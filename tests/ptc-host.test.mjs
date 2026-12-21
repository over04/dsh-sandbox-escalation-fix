import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { createRequire, registerHooks } from 'node:module'
import { tmpdir } from 'node:os'
import { isAbsolute, join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

const installDir = process.env.DSH_INSTALL_DIR
assert.ok(installDir && isAbsolute(installDir), 'Set DSH_INSTALL_DIR to the absolute directory of a DSH npm installation')
const hostManifest = pathToFileURL(join(installDir, 'package.json')).href
const pluginUrl = new URL('../lib/index.mjs', import.meta.url).href

function loadHostPackage(name) {
  return import(`@deepseek-ai/${name}`)
}

function runCodeSchema(assembly) {
  const schema = assembly.tools.find(tool => tool.name === 'run_code')
  assert.ok(schema, 'The PTC executor must expose run_code')
  return schema
}

function assertTargets(schema, targets) {
  const { properties } = schema.parameters
  assert.equal(properties.code.type, 'string')
  assert.equal(properties.description.type, 'string')
  assert.equal(properties.timeoutMs.type, 'number')
  assert.deepEqual(properties.sandbox_permissions?.enum, targets)
  assert.equal(Object.hasOwn(properties, 'justification'), targets !== undefined)
  assert.equal(schema.description.includes('Request wider access only after evidence of a denial.'), targets !== undefined)
  assert.match(schema.description, /Programs are never replayed automatically\./)
}

await test('real hosts project Native and PTC schemas without replacing DSH approvals', async (t) => {
  // 让测试和构建产物使用实际宿主依赖，独立于旧版开发测试依赖。
  const hostImports = registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier.startsWith('@deepseek-ai/') && (context.parentURL === import.meta.url || context.parentURL === pluginUrl)) {
        return nextResolve(specifier, { ...context, parentURL: hostManifest })
      }
      return nextResolve(specifier, context)
    },
  })
  t.after(() => hostImports.deregister())
  const { Context } = await loadHostPackage('cordis')
  const { default: plugin } = await import(pluginUrl)
  const { SessionId } = await loadHostPackage('dsh-session')
  const { setSandboxMode } = await loadHostPackage('dsh-sandbox-policy')
  const { setApprovalPolicy } = await loadHostPackage('dsh-user-approval')
  const { assembleContextFor } = await loadHostPackage('dsh-agent')
  // DSH 0.3 split the registries and the session store into dedicated
  // packages. Select by the tested host, and never hide a load error.
  const hostRequire = createRequire(hostManifest)
  function hostHas(name) {
    try {
      hostRequire.resolve(`@deepseek-ai/${name}`)
      return true
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error
      return false
    }
  }
  function registryName(mode) {
    const modern = `dsh-tool-registry-${mode}`
    return hostHas(modern) ? modern : `dsh-tool-executor-${mode}`
  }
  const nativeRegistry = await loadHostPackage(registryName('native'))
  const ptcRegistry = await loadHostPackage(registryName('ptc'))
  const hasSessionStore = hostHas('dsh-session-store')
  const { default: SessionStore } = await loadHostPackage(hasSessionStore ? 'dsh-session-store' : 'dsh-session')
  const ctx = new Context()
  t.after(() => ctx.fiber.dispose())
  await ctx.plugin(SessionStore)
  for (const name of [
    'dsh-session-projection', 'dsh-system-prompt', 'dsh-llm', 'dsh-agent', 'dsh-tools',
    'dsh-fs-local', 'dsh-subprocess-local', 'dsh-sandbox-local', 'dsh-sandbox-policy',
    'dsh-user-approval', 'dsh-working-directory',
  ]) {
    await ctx.plugin((await loadHostPackage(name)).default)
  }
  await ctx.plugin((await loadHostPackage('dsh-ptc-runtime-node')).default, { timeoutMs: 5_000 })
  await ctx.plugin(nativeRegistry)
  if (hasSessionStore) {
    const root = await mkdtemp(join(tmpdir(), 'dsh-ptc-test-'))
    t.after(() => rm(root, { recursive: true, force: true }))
    const persistence = await loadHostPackage('dsh-session-persistence-jsonl')
    await ctx.plugin(persistence, { root })
    await ctx.plugin((await loadHostPackage('dsh-session-data-persisted')).default)
  }
  await ctx.plugin((await loadHostPackage('dsh-agent-loop')).default)
  const pluginFiber = await ctx.plugin(plugin, { logLevel: 'silent' })

  const targetNames = ['bash', 'pwsh', 'write', 'edit']
  const targets = ['workspace-write', 'danger-full-access']
  for (const name of targetNames) {
    ctx.tools.register({
      name,
      description: 'Fixture tool; no operating-system effects.',
      parameters: {
        type: 'object',
        properties: {
          sandbox_permissions: { type: 'string', enum: targets },
          justification: { type: 'string' },
        },
      },
      output: {
        schema: { type: 'string' },
        render: (_args, value) => [{ type: 'text', text: value }],
      },
      execute: async () => 'fixture only',
    })
  }

  const agent = await ctx.agentLoop.create(SessionId('ptc-schema-test'))
  const checkNative = async (expected) => {
    const { tools } = await ctx.systemPrompt.assemble(assembleContextFor(agent))
    for (const name of targetNames) {
      const definition = tools.find(tool => tool.name === name)
      assert.ok(definition, name)
      assert.deepEqual(definition.parameters.properties.sandbox_permissions?.enum, expected, name)
      assert.equal(Object.hasOwn(definition.parameters.properties, 'justification'), expected !== undefined, name)
    }
  }
  setSandboxMode(agent.session, 'read-only')
  setApprovalPolicy(agent.session, 'ask')
  await checkNative(targets)
  setSandboxMode(agent.session, 'workspace-write')
  await checkNative(['danger-full-access'])
  setApprovalPolicy(agent.session, 'never')
  await checkNative(undefined)
  await agent.ctx.plugin(ptcRegistry)
  const schema = async () => runCodeSchema(await ctx.systemPrompt.assemble(assembleContextFor(agent)))
  const run = async (id, parameters) => {
    const { results: [settled] } = await ctx.tools.execute({
      agent,
      signal: AbortSignal.timeout(8_000),
      calls: [{ type: 'tool-call', id, name: 'run_code', arguments: JSON.stringify(parameters) }],
    })
    assert.ok(settled)
    return settled.result
  }

  setSandboxMode(agent.session, 'danger-full-access')
  setApprovalPolicy(agent.session, 'ask')
  assertTargets(await schema(), undefined)
  // RC.5 takes a function body; the current runtime takes statements.
  const ordinary = await run('ordinary-ptc', { code: hasSessionStore ? 'inspect(21 * 2)' : 'return 21 * 2', description: 'Calculate a numeric result' })
  assert.equal(ordinary.isError, false, ordinary.error?.message)
  if (hasSessionStore) assert.match(JSON.stringify(ordinary.value), /42/)
  else assert.equal(ordinary.value.result, 42)

  setSandboxMode(agent.session, 'read-only')
  assertTargets(await schema(), ['workspace-write', 'danger-full-access'])
  setSandboxMode(agent.session, 'workspace-write')
  assertTargets(await schema(), ['danger-full-access'])
  agent.session.append('turn/start', { turn: 1 })
  const wider = await run('wider-ptc', {
    code: hasSessionStore ? 'inspect(42)' : 'return 42',
    description: 'Check program approval handling',
    sandbox_permissions: 'danger-full-access',
    justification: 'Exercise the real approval service without an answerer.',
  })
  assert.equal(wider.isError, true)
  assert.equal(wider.error.info.code, 'SANDBOX_ESCALATION_UNAVAILABLE')
  const approvals = agent.session.snapshotEvents().filter(event => event.type === 'approval/asked' || event.type === 'approval/decided')
  assert.equal(approvals[0]?.data.toolName, 'run_code')
  assert.equal(approvals[0]?.data.callId, 'wider-ptc')
  assert.equal(approvals[1]?.data.outcome, 'unavailable')

  setApprovalPolicy(agent.session, 'never')
  assertTargets(runCodeSchema(await ctx.systemPrompt.assemble({ scope: agent })), undefined)
  assert.equal((await ctx.systemPrompt.assemble()).tools.some(tool => tool.name === 'run_code'), false)
  await pluginFiber.dispose()
  assertTargets(await schema(), ['workspace-write', 'danger-full-access'])
})
