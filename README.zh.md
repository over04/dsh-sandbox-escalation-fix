# DSH 沙箱与审批 API 插件

接入 DSH 官方 `sandboxPolicy` 与 `approval` 服务。

## 功能

- 读取官方沙箱策略；
- 读取官方审批策略；
- 不注册工具；
- 不改写参数、Schema、提示词或结果；
- 沙箱、审批、执行和结果展示由 DSH 官方服务负责。

## 安装

在 DSH 的 **设置 → 插件 → 添加插件** 中选择本项目目录，启用后重启对应 Profile。

## 兼容范围

支持 DSH `>=0.2.2-rc.5 <=0.4.0-alpha.1`。

详细记录见 [兼容性记录](docs/compatibility.md)。
