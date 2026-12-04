# 在 DSH 源码仓库安装

在已构建的 DSH 源码根目录使用 `pnpm dsh`：

```sh
pnpm dsh plugin --profile web add github:over04/dsh-sandbox-escalation-fix#main
pnpm dsh --profile web --dump-config
pnpm dsh web
```

从 Release 安装时，把 Git 地址换成解压后的 `.tgz` 路径。卸载：`pnpm dsh plugin --profile web remove dsh-sandbox-escalation-fix`。
