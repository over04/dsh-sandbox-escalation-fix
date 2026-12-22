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

Supports DSH `>=0.2.2-rc.5 <=0.3.0-rc.4`.

See the [compatibility record](docs/compatibility.md) for verification details.