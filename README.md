# AI Career Planner

这是可直接导入 Vercel 的部署包。它不需要数据库、账号系统、API Key 或环境变量。

## 文件说明

- `api/index.js`：Vercel 的网站入口。
- `dist/server/index.js`：AI Career Planner 的完整网页与交互逻辑。
- `vercel.json`：将所有访问路径交给网站入口处理。

## 部署

1. 在 GitHub 新建一个空仓库，例如 `ai-career-planner`。
2. 上传本目录中的全部文件（不要上传父目录）。
3. 登录 Vercel，选择 **Add New → Project**。
4. 授权 Vercel 读取该 GitHub 仓库，然后点击 **Deploy**。
5. 等待完成后，Vercel 会提供一个公开的 `*.vercel.app` 地址。

本项目不需要配置 Environment Variables。
