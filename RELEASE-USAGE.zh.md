# Release ZIP 安装与卸载

退出 DSH，将脚本和 `.tgz` 解压到同一目录。

| 系统 | 安装 | 卸载 | 指定 Profile |
| --- | --- | --- | --- |
| Windows | `powershell -NoProfile -ExecutionPolicy Bypass -File .\install-release.ps1` | `powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall-release.ps1` | `-Profile headless` |
| Linux / macOS | `sh ./install-release.sh` | `sh ./uninstall-release.sh` | 追加 `headless` |

默认 Profile 为 `web`。操作后重启 DSH。
