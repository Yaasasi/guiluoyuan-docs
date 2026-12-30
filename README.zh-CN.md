# 归落原 · Ourmoe (`www.our.moe`)

[English](./README.md) | [简体中文](./README.zh-CN.md)

> 万千热爱，皆有归落之处。 / Every passion finds its home.

归落原（Ourmoe）文档站，基于 [Nextra 4](https://nextra.site) 与 [Next.js 16](https://nextjs.org)（App Router）构建。

## 特性

- **多语言支持（i18n）**：内置简体中文（`zh`）、繁體中文（香港，`zh-HK`）与 English（`en`）。`zh-HK` 内容通过 `opencc-js` 在 `predev` / `prebuild` 阶段自动从 `content/zh/` 转换生成。
- **全文检索**：构建后自动运行 [Pagefind](https://pagefind.app) 生成多语言离线搜索索引（兼容 Vercel Build Output）。
- **画廊与自动图片压缩**：内置画廊（支持分类筛选、宽屏自适应网格、无黑边灯箱预览及鼠标左右半区/方向键切换），并通过 `sharp` 在 `predev` / `prebuild` 自动将 `public/images/gallery/` 中的新图片压缩为轻量 WebP。
- **爱发电静态赞助名单**：构建时（`prebuild`）自动通过 `scripts/sync-sponsors.mjs` 拉取爱发电开放平台（`query-sponsor`）数据并写入 `data/sponsors.json`，按累计赞助金额降序静态渲染赞助者头像与 ID（零运行时请求，不向前端暴露 Token 与金额）。
- **自定义字体与缓存优化**：使用 `975Maru SC Medium` WOFF2 分片加载，并为 `/fonts/` 与 `/images/gallery/` 配置长缓存策略。
- **氛围细节**：支持「落雪 / 落樱 / 关闭」窗口特效切换（挂载于侧边栏底部，遵循 `prefers-reduced-motion`），以及原生 `<dialog>` 公告弹窗。

## 目录结构

```text
├── app/
│   ├── [lang]/          # 多语言布局与 MDX 动态路由
│   └── style.css        # 全局样式（字体、主题、画廊、特效与弹窗）
├── components/          # 自定义组件（AfdianSponsors / Gallery / WindowEffects / NoticeDialog 等）
├── content/
│   ├── zh/              # 简体中文源内容（维护入口）
│   ├── en/              # 英文内容
│   └── zh-HK/           # 自动生成的香港繁体内容（已 .gitignore）
├── data/
│   ├── gallery.js       # 画廊分类与图片条目配置
│   └── sponsors.json    # 构建时生成的静态赞助名单（不含敏感信息）
├── examples/
│   └── dynamic-sponsors/ # 归档的动态 API 赞助方案（默认不启用）
├── public/
│   ├── fonts/           # 975Maru SC Medium WOFF2 分片字体
│   └── images/gallery/  # 画廊图片（按系列/周目分目录存放）
├── scripts/
│   ├── optimize-gallery.mjs  # 自动将画廊原图压缩为 WebP 并更新引用路径
│   ├── sync-sponsors.mjs     # 构建时拉取爱发电赞助名单写入 data/sponsors.json
│   ├── sync-zh-hk.mjs        # 自动从 content/zh 生成 content/zh-HK
│   └── postbuild.mjs         # 构建后生成 Pagefind 索引
├── COPYING.md           # 复制与品牌指南（英文）
├── COPYING.zh-CN.md     # 复制与品牌指南（简体中文）
├── LICENSE              # AGPL-3.0-only 许可协议原文
├── next.config.mjs      # Next.js / Nextra 配置与缓存响应头
└── proxy.js             # 多语言路由中间件与旧 /zh-TW 重定向
```

## 本地开发

环境要求：`Node.js >= 20.9.0`，包管理器推荐 `pnpm`。

1. 安装依赖：

   ```bash
   pnpm install
   ```
2. （可选）配置爱发电开放平台 API 凭据：

   复制 `.env.example` 为 `.env.local` 并填入：

   ```env
   AFDIAN_USER_ID=你的_user_id
   AFDIAN_TOKEN=你的_api_token
   ```

   > 若未配置，站点仍可正常构建与运行，并使用现有的 `data/sponsors.json`。
   >
3. 启动开发服务器：

   ```bash
   pnpm dev
   ```

   访问 [http://localhost:3000](http://localhost:3000) 即可预览。

## 常用命令

| 命令                          | 说明                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| `pnpm dev`                  | 自动压缩画廊新图、同步`zh-HK`，并启动开发服务器                                    |
| `pnpm build`                | 自动拉取赞助名单、压缩画廊新图、同步`zh-HK`、执行生产构建并生成 Pagefind 搜索索引  |
| `pnpm start`                | 启动生产环境服务（预览构建结果与全文搜索）                                           |
| `pnpm run sync:sponsors`    | 手动拉取爱发电赞助名单并更新`data/sponsors.json`                                   |
| `pnpm run sync:zh-hk`       | 手动从`content/zh/` 重新生成 `content/zh-HK/`                                    |
| `pnpm run optimize:gallery` | 手动将`public/images/gallery/` 中的 PNG/JPG 压缩为 WebP 并更新 `data/gallery.js` |

## 内容维护

### 新增文档或公告

- 仅需维护 `content/zh/` 与 `content/en/` 下的 `.mdx` 与 `_meta.js`，`content/zh-HK/` 会在开发或构建时自动生成，请勿手动编辑。
- 向本文档站贡献内容时，中文排版与格式请遵循 [《中文文案排版指北》](https://github.com/sparanoid/chinese-copywriting-guidelines)（包括空格、标点与大小写等规范），以保持全站阅读体验清晰统一。

### 新增画廊照片

1. 将图片放入 `public/images/gallery/<系列>/<周目>/`（如 `original/sixth/`、`summerfestival/2025/`）。
2. 在 `data/gallery.js` 的 `GALLERY_ITEMS` 中追加一条记录（含 `id`、`src`、`category`、`date`、`author`、`title`、`description`）。
3. 运行 `pnpm run optimize:gallery`（或直接 `pnpm dev` / `pnpm build`），脚本会自动将图片压缩为 WebP 并同步更新 `data/gallery.js` 中的后缀路径。

## 部署说明

项目推荐部署至 **Vercel**（默认分支 `1.0`）：

- 在 **Project Settings → Environment Variables** 中添加 `AFDIAN_USER_ID` 与 `AFDIAN_TOKEN` 以在每次构建时刷新赞助名单。
- 若域名接入了 Cloudflare，建议将 **Browser Cache TTL** 设为 **Respect Existing Headers**，使字体与画廊图片的长缓存头生效。

## 相关链接

- 官方网站：[https://www.our.moe/](https://www.our.moe/)
- 官方邮箱：`help@service.our.moe`
- 哔哩哔哩：[@Yaasasi（UID:407689732）](https://space.bilibili.com/407689732)
- 爱发电：[https://afdian.com/@Yaasasi](https://afdian.com/@Yaasasi)

## 许可协议

- 站点代码采用 [GNU Affero General Public License v3.0（AGPL-3.0-only）](./LICENSE) 许可。
- 品牌资产、画廊照片与站内原创内容的复制与使用限制，请参阅 [COPYING.md](./COPYING.md)（[简体中文](./COPYING.zh-CN.md)）。
- 站内文档与原创内容除另有注明外，均采用 [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) 许可协议。
