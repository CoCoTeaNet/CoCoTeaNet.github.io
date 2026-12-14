# BLOG

#### 介绍

博客，用于日常记录 —— 基于 [VitePress](https://vitepress.dev) 构建的静态站点。

#### 在线访问

https://live1024.cn/

（GitHub Pages 默认域名 cocoteanet.github.io 会自动跳转到该域名）

#### 本地开发

```bash
npm install
npm run docs:dev      # 本地预览，默认 http://localhost:5173
```

#### 构建

```bash
npm run docs:build    # 产物输出到 .vitepress/dist
npm run docs:preview  # 预览构建产物
```

#### 部署

推送到 GitHub 的 `master` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages，
无需手动操作。流水线定义见 `.github/workflows/deploy-pages.yml`。

当前仓库配置了两个远程：

```bash
git push github master   # 推送到 GitHub，触发 GitHub Pages 自动部署
git push origin master   # 推送到 Gitee
```

也可以执行 `npm run deploy`，通过脚本构建并上传到腾讯云 COS（需先配置 `.env`）。
