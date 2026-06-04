# 洛琪希·米格路迪亚角色档案

一个桌面端优先的 Vite + React + TypeScript 长篇角色专题页。页面以“魔法档案馆”为视觉方向，展示洛琪希的基础档案、离乡经历、魔术修行、教师贡献、灾变寻找、迷宫再会、人物关系、魔术贡献、性格剖析和完整时间线。

## 运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 素材

页面中的角色主视觉、村落、星盘手稿、迷宫水光和水系徽记均为项目内原创 PNG 素材，保存在 `src/assets/generated`。素材生成脚本在 `scripts/generate_assets.py`，可使用本地 Python + Pillow 重新生成。

## 验收记录

- `npm run build` 已通过。
- 已用桌面浏览器截图检查首屏、迷宫章、关系星图、贡献章和时间线。
- QA 截图保存在 `qa/` 目录。
