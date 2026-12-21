# dsh-sandbox-escalation-fix

[![DSH >=0.2.2-rc.5 <=0.3.0-rc.4](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.5%20%3C%3D0.3.0--rc.4-6d28d9)](docs/compatibility.md)

[English](README.md) | 简体中文

插件只向模型展示当前会话可用的提权选项。会话已有全权限或关闭审批时，隐藏 `sandbox_permissions` 和 `justification`。原生模式和 PTC 模式中的 `bash`、`pwsh`、`write`、`edit`，以及 PTC 外层的 `run_code` 都适用。沙箱限制和审批仍由 DSH 处理。

## 安装

```sh
dsh plugin --profile web add github:over04/dsh-sandbox-escalation-fix#main
```

[插件索引](https://github.com/over04/plugin-index) · [分发 SHA](https://github.com/over04/dsh-sandbox-escalation-fix/blob/dist/dsh-distributions.json)

安装后重启 DSH。

卸载：

```sh
dsh plugin --profile web remove dsh-sandbox-escalation-fix
```

[兼容性记录](docs/compatibility.md)

## 许可证

[MIT](LICENSE)

[插件图标](./docs/icon.svg)
