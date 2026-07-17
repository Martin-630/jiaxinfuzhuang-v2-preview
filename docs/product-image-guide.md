# V2 Preview 产品图片规范

V2 Preview 的展示图片全部使用高清 WebP。产品图片继续遵循“按用户文件名绑定用途”的规则，不自行改变图片类别或顺序。

## 产品目录

```text
assets/products/
  steel-hooks/
  stainless-underwire/
  coated-underwire/
  boning/
  steel-strip/
  u-v-shaped-underwire/
  w-shaped-underwire/
  eyelet/
```

## 统一图片槽位

每类产品优先使用以下六个文件：

- `overview.webp`：产品全貌图
- `detail.webp`：细节特写图
- `sizes.webp`：多规格展示图
- `options.webp`：多型号或多颜色展示图
- `application.webp`：应用场景图
- `packaging.webp`：批量包装图

W 钢圈当前真实素材为五张，因此暂不使用 `options.webp`，页面模板会自动保持五图布局。

## 图片要求

- 保持原始长宽比，不拉伸、不裁掉产品主体。
- 产品图优先使用 1200px 以上原图。
- 工厂图优先使用 1600px 左右横图。
- 转换 WebP 时使用高质量参数，不降低可见清晰度。
- 所有非首屏图片使用懒加载。

## 更新后检查

- 首页产品卡与详情页主图保持一致。
- 图片用途、文件名、标题与 alt 文案一致。
- 桌面、平板和手机端没有横向溢出。
- 运行 `node tools/check_site.mjs`，确认链接、SEO、WebP、懒加载与预览隔离全部通过。
