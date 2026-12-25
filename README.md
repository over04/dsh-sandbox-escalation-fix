# DSH sandbox and approval API plugin

Connects to DSH's official `sandboxPolicy` and `approval` services.

## Features

- Reads the official sandbox policy.
- Reads the official approval policy.
- Registers no tools.
- Does not rewrite arguments, schemas, prompts, or results.
- DSH owns sandboxing, approval, execution, and result presentation.

## Install

In DSH, open **Settings → Plugins → Add plugin**, select this project directory, enable the plugin, and restart the matching profile.

## Compatibility

[![DSH >=0.2.2-rc.5 <=0.4.0-alpha.1](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.5%20%3C%3D0.4.0--alpha.1-6d28d9)](docs/compatibility.md)

Supports DSH `>=0.2.2-rc.5 <=0.4.0-alpha.1`.

See the [compatibility record](docs/compatibility.md) for verification details.
