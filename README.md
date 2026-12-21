# DSH 沙箱权限请求兼容

适用于 DSH Web 的沙箱权限请求兼容插件。

[![DSH Web](https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-2563eb)](#功能)
[![Git 安装](https://img.shields.io/badge/%E5%AE%89%E8%A3%85-Git-047857)](#git-安装)
[![DSH >=0.2.2-rc.5 <=0.3.0-rc.4](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.5%20%3C%3D0.3.0--rc.4-6d28d9)](docs/compatibility.md)

## 功能

| 功能 | 说明与实拍 |
| :--- | :--- |
| **权限选项** | 仅向模型展示当前会话可用的权限选项。全权限或关闭审批时隐藏 `sandbox_permissions` 和 `justification`，减少无效的权限请求。<br><a href="docs/screenshots/errors.webp"><img src="docs/screenshots/errors.webp" alt="未启用插件时的权限参数报错" width="300"></a> |
| **工具适配** | 覆盖原生和 PTC 模式下的 `bash`、`pwsh`、`write`、`edit`，以及 PTC 外层的 `run_code`。沙箱限制与审批仍由 DSH 执行。<br><a href="docs/screenshots/tools.webp"><img src="docs/screenshots/tools.webp" alt="启用插件后的工具调用记录" width="300"></a> |

## Git 安装

```sh
dsh plugin --profile web add git+https://github.com/over04/dsh-sandbox-escalation-fix.git#dev
```

安装后重启 DSH。卸载命令：`dsh plugin --profile web remove dsh-sandbox-escalation-fix`。

[兼容性报告](https://github.com/over04/dsh-sandbox-escalation-fix/blob/dev/docs/compatibility.md) · [插件图标](https://github.com/over04/dsh-sandbox-escalation-fix/blob/dev/docs/icon.svg) · [插件索引](https://github.com/over04/plugin-index)

[分发记录](https://github.com/over04/dsh-sandbox-escalation-fix/blob/dist/dsh-distributions.json) · [MIT 许可证](LICENSE)

<details>
<summary>English</summary>

### DSH Sandbox Escalation Compatibility

| Feature | Behavior |
| :--- | :--- |
| **Session permissions** | Only available escalation options are shown to the model. Full access or disabled approvals hide `sandbox_permissions` and `justification`. |
| **Tool support** | Covers `bash`, `pwsh`, `write` and `edit` in Native and PTC modes, including the outer `run_code` tool. DSH enforces sandbox limits and handles approvals. |

The Git command above installs the development branch. DSH loads the plugin on restart. The uninstall command is `dsh plugin --profile web remove dsh-sandbox-escalation-fix`.

</details>
