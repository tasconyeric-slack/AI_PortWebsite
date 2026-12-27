# liyz. · Portfolio

中文优先的双语个人作品集，展示 BeautyAI、Public Markets、企业 AI 评测和商业化研究。

## 本地预览

使用 Node.js 22 和 npm，在仓库根目录运行以下命令。

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 4187
```

打开 [中文首页](http://127.0.0.1:4187/) 或 [English](http://127.0.0.1:4187/en)。

## 检查与构建

```sh
npm run lint
npm run build
```

Next.js 将静态页面导出至 `out/`。静态托管需要支持无扩展名 URL 对应的 HTML 文件。

## 维护

- `src/content/` 管理双语内容、图表与任务样例。
- `src/components/` 包含作品卡、详情正文、交互图表与联系组件。
- `src/app/` 管理路由、页面布局与样式。
- `public/` 存放站内使用的截图、合成样本对照图与机构标识。
