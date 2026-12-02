# 发布流程

- `dev`：插件运行文件或包清单变化时生成预览版。首次预览为 `0.2.1-dev.1`。
- `main`：合入插件变更时发布稳定版。首个稳定版为 `0.2.1`，下一轮预览从 `0.2.2-dev.1` 开始。
- `dist/dsh-distributions.json`：保留版本、源码提交和安装提交。DSH 索引用完整提交哈希安装。
- 源码变更提交前运行 `npm ci`、`npm test`、`npm run build`，同时提交更新后的 `lib/`。发布 CI 校验构建结果与仓库一致。
- 本仓库的 `DSH_INDEX_SYNC_TOKEN` 用于触发索引自动同步。令牌的配置见 [DSH 插件索引](https://github.com/over04/plugin-index#接入新插件)。
