# 动态获取赞助名单方案（已归档，默认不启用）

此目录仅用于备份保留原动态 API 方案，不会被 Next.js 编译或部署，**对线上性能与构建没有任何影响**。

默认线上启用的是构建时静态方案（`scripts/sync-sponsors.mjs` + `data/sponsors.json` + `components/AfdianSponsors.jsx`）。

## 如需切回动态方案

1. 将 `route.js` 移回 `app/api/sponsors/route.js`。
2. 将 `AfdianSponsors.client.jsx` 覆盖回 `components/AfdianSponsors.jsx`。
3. 确保本地 `.env.local` 或 Vercel 环境变量已配置 `AFDIAN_USER_ID` 与 `AFDIAN_TOKEN`。
4. 可按需移除 `package.json` `prebuild` 中的 `node scripts/sync-sponsors.mjs`。
