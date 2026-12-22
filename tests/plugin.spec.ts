import { describe, expect, it, vi } from 'vitest'
import Plugin, { inject, startPlugin } from '../src/index.ts'

function context() {
  const resolve = vi.fn(() => ({ mode: 'workspace-write' as const, workspaceRoot: '/workspace' }))
  const info = vi.fn()
  return {
    ctx: {
      sandboxPolicy: { resolve },
      approval: { config: { policy: 'ask' as const } },
      logger: { info },
    } as any,
    resolve,
    info,
  }
}

describe('official DSH API bridge', () => {
  it('declares only the official policy and approval services', () => {
    expect(inject).toEqual(['sandboxPolicy', 'approval'])
    expect(Plugin.inject).toBe(inject)
  })

  it('reads the official services without registering or wrapping tools', () => {
    const { ctx, resolve, info } = context()
    startPlugin(ctx, {})
    expect(resolve).toHaveBeenCalledOnce()
    expect(info).toHaveBeenCalledWith(expect.stringContaining('official DSH sandbox/approval APIs'))
  })

  it('supports silent activation', () => {
    const { ctx, info } = context()
    startPlugin(ctx, { logLevel: 'silent' })
    expect(info).not.toHaveBeenCalled()
  })
})
