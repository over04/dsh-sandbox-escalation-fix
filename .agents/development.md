# DSH 官方沙箱与审批 API 桥开发

- **宿主契约**：插件只注入 `sandboxPolicy` 与 `approval`；Schema、审批请求、执行和结果展示全部由 DSH 官方服务负责。
- **专项回归**：Vitest 检查官方服务契约和静默激活；构建产物由 `npm run build` 生成。
