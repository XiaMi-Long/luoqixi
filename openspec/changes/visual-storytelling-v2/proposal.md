## Why

当前版本已经完成长篇角色档案，但视觉重心偏文字和资料卡，和“动画角色专题页”的观看入口不够一致。新版需要让用户先被画面、季节、人物剪影和场景氛围吸引，再通过较轻的文字层理解洛琪希的生平与贡献。

## What Changes

- 将页面重构为图片主导的沉浸式长卷，每章使用大幅原创场景图和人物前景融合排版。
- 以春、夏、秋、冬、静夜等季节/气候线索组织章节视觉节奏。
- 重点重做“第一次带鲁迪乌斯走出家门”的春日场景，参考动画第 2 话公开资料后生成原创构图。
- 压缩每屏正文密度，把完整信息拆成镜头旁白、浮层注解、关系标记和时间线片段。
- 使用 Framer Motion 的滚动进度、章节入场、视差层和 reduced-motion 降级。

## Capabilities

### New Capabilities

- `visual-storytelling-archive`: 洛琪希角色页的图片主导视觉叙事、季节章节、原创素材和滚动动效。

### Modified Capabilities

- `roxy-archive-page`: 将既有档案式页面的表现层要求调整为视觉叙事长页。

## Impact

- 影响 `src/App.tsx`、`src/App.css`、`src/index.css`、`src/data` 和项目内生成素材。
- 新增视觉资产生成脚本和 v2 原创图片资源。
- 不改变 Vite/React/TypeScript 技术栈，不引用官方截图或外部图片。
