import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import type {} from '@deepseek-ai/dsh-sandbox-policy'
import type {} from '@deepseek-ai/dsh-user-approval'

export interface Config {
  logLevel?: 'silent' | 'info' | 'debug'
}

export const Config: z<Config> = z.object({
  logLevel: z.union(['silent', 'info', 'debug'] as const).default('info'),
})

export const name = 'sandbox-escalation-fix'
// 只依赖 DSH 官方的策略与审批服务。
export const inject = ['sandboxPolicy', 'approval'] as const

export function startPlugin(
  ctx: Context,
  config: Config = {},
): void {
  // 读取官方接口作为激活契约；插件本身不注册工具或改写执行过程。
  const policy = ctx.sandboxPolicy.resolve()
  const approvalPolicy = ctx.approval.config.policy ?? 'ask'
  if ((config.logLevel ?? 'info') !== 'silent') {
    ctx.logger.info(`sandbox-escalation-fix: using official DSH sandbox/approval APIs (mode=${policy.mode}, approval=${approvalPolicy})`)
  }
}

export function apply(ctx: Context, config: Config = {}): void {
  startPlugin(ctx, config)
}

export default { name, inject, Config, apply }
