---
name: 发布技能库更新
description: 内容更新后一键发布小白的技能库：校验构建、提交并推送 GitHub main，自动触发 Cloudflare Pages 重新构建。Use when the user says new content is ready, asks to publish/更新上线/上传到 GitHub/部署 the skill library.
---

# 发布技能库更新

当用户表示有新内容已经更新，或要求发布、上传到 GitHub、部署上线时，直接运行本流程。运行本技能就代表执行发布。

## 前置检查

- 在仓库根目录（包含 `package.json` 和 `wrangler.toml`）工作。
- 当前分支必须是 `main`，远端 `origin` 指向 `https://github.com/YYT-0901/My-Skills.git`。
- 保留用户已有改动，不要重置、清理或丢弃任何文件。
- 不要自行修改环境变量、GitHub Secrets 或 Cloudflare 控制台配置；需要配置时只告诉用户。

## 一键发布

1. 根据本次更新写一句简洁的提交说明，例如 `content: add <skill-name>`。
2. 在仓库根目录执行：

```sh
node .opencode/skills/publish-site/scripts/publish.mjs --message "content: 更新内容说明"
```

3. 脚本会自动完成：
   - 检查工作区改动；没有改动时直接退出；
   - 执行 `npm run typecheck`；
   - 执行 `npm run build`；
   - `git add -A` 并提交；
   - `git push origin main`；
   - 如果设置了 `CLOUDFLARE_DEPLOY_HOOK_URL`，在 push 后向该地址发送 POST 请求，触发 Cloudflare Pages 重新构建。
4. 成功后向用户报告 commit hash、提交说明、GitHub 提交链接和线上地址 `https://xiaobai-skills.pages.dev/`（或 `SITE_ORIGIN`）。
5. 如果构建失败，不要提交，先修复问题。
6. 如果本地提交成功但推送失败，本地 commit 会保留；修复 GitHub 认证后执行 `git push origin main`，不要重置提交。

## 环境变量

- `NODE_VERSION=22.16`：在 Cloudflare Pages 页面的构建环境变量中配置。仓库要求 Node.js 22.16 或更高版本。
- `SITE_ORIGIN`：可选，Cloudflare Pages 构建环境变量。使用自定义域名时设置为 `https://你的域名`；默认使用 `https://xiaobai-skills.pages.dev`。它会影响 canonical、sitemap 和 robots。
- `CLOUDFLARE_DEPLOY_HOOK_URL`：可选，Cloudflare Pages Deploy Hook 地址。设置后脚本会在 push 之后额外触发一次重建；如果 Cloudflare Pages 的 Git 自动部署已开启，不要设置，否则会重复构建。
- `GITHUB_TOKEN` / `GH_TOKEN`：通常不需要。本机 Git 凭据助手已登录，或已执行 `gh auth login` 即可推送。

不要读取、打印或提交任何 token，也不要把密钥写入仓库。
