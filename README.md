# dsh-sandbox-escalation-fix

[![DSH >=0.2.2-rc.5 <=0.3.0-rc.4](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.5%20%3C%3D0.3.0--rc.4-6d28d9)](docs/compatibility.md)

English | [简体中文](README.zh.md)

The plugin shows the model only the escalation options available in the current session. With full access or approvals disabled, it hides `sandbox_permissions` and `justification`. This applies to `bash`, `pwsh`, `write`, and `edit` in both Native and PTC modes, as well as the outer PTC `run_code` tool. DSH still enforces the sandbox and handles approvals.

## Installation

```sh
dsh plugin --profile web add github:over04/dsh-sandbox-escalation-fix#main
```

[Index](https://github.com/over04/plugin-index) · [Distribution SHAs](https://github.com/over04/dsh-sandbox-escalation-fix/blob/dist/dsh-distributions.json)

Restart DSH after installation.

To uninstall:

```sh
dsh plugin --profile web remove dsh-sandbox-escalation-fix
```

[Compatibility evidence](docs/compatibility.md)

## License

[MIT](LICENSE)

[Plugin icon](./docs/icon.svg)
