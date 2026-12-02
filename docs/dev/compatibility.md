# DSH 沙箱权限请求兼容：兼容性报告

验证对象：插件索引稳定版 [0.2.1](https://github.com/over04/dsh-sandbox-escalation-fix/blob/3df2534670f9e3ff5de428921217fe32d7bae901/package.json)，安装提交 `3df2534670f9e3ff5de428921217fe32d7bae901`。同一 DSH 配置内的主机依赖保持版本一致；插件清单要求 Node.js `^22.19.0` 或 `>=24.0.0`，且精确要求 DSH `0.2.2-rc.5`。

## DSH 0.2 系列

| DSH 主机版本 | 插件 0.2.1 清单 | 验证范围 |
| --- | --- | --- |
| 0.2.0 系列、0.2.1 系列（含 alpha / rc / 正式版） | 不匹配 | 未测 |
| 0.2.2-alpha 系列、0.2.2-rc.1～rc.4 | 不匹配 | 未测 |
| 0.2.2-rc.5 | 匹配 | 外层 PTC `run_code` 使用真实主机验证；Native 与 PTC 工具投影另有自动化覆盖 |
| 0.2.2 的其余版本（包括正式版）、0.2.3 及后续 0.2.x | 不匹配 | 未测 |

## 验证记录

- [0.2.1 发布流水线](https://github.com/over04/dsh-sandbox-escalation-fix/actions/runs/46891149447)通过发布校验。此次在 Linux、Node.js 24 下检出 0.2.1 安装提交重跑，42 项单元／集成测试通过，构建成功。覆盖 Native 与 PTC 模式下的工具参数、会话隔离、工具替换、卸载恢复和权限不匹配的拒绝路径。Desktop 隐藏包清单的回退路径由测试模拟，不等同于 Desktop 实机。
- [真实 PTC 主机用例](https://github.com/over04/dsh-sandbox-escalation-fix/blob/3df2534670f9e3ff5de428921217fe32d7bae901/tests/ptc-host.test.mjs)使用真实 DSH `0.2.2-rc.5` 复跑成功，针对 `run_code` 验证会话间的权限参数投影，并验证扩大权限仍交给 DSH 的审批服务。构建后以 DSH npm 安装目录设置 `DSH_INSTALL_DIR`，运行 `npm run test:ptc` 复测。
- 本报告未验证 Windows/macOS 实机、远程主机和 Desktop 完整流程。

## 与同一索引内插件共存

| 组合（DSH 0.2.2-rc.5） | 状态 |
| --- | --- |
| 0.2.1 + DSH 移动端优化 | 未做同一 Profile 联测 |
| 0.2.1 + DSH 通用增强 | 未做同一 Profile 联测 |
| 三个插件同时启用 | 未联测 |

本插件处理主机侧传给模型的工具参数；上述两个插件处理 Web 界面。作用层不同，不能替代联测。同一主机上多个插件同时包装相同工具时，集成测试只验证了使用本项目显式包装协议的模拟插件，不代表支持任意包装器。

## 权限边界

插件依据当前会话展示可请求的权限选项，去掉冗余的同级请求；DSH 仍执行沙箱策略及审批。真正需要扩大权限的请求不转成免审批调用。遇到无法确认的宿主工具协议或不一致的宿主依赖时，以保留宿主原有行为为准。
