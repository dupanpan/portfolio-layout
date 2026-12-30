# Portfolio Layout Skeleton — v1

这是按规格表搭建的**桌面 1440px 静态页面骨架**，用于先锁定页面顺序、最大宽度、栅格、首屏布局和字号层级。它不是完整视觉还原稿。

## 范围

- 仅桌面 1440px：内容栏最大宽度 `920px`，正文阅读宽度 `680px`。
- 仅第一版骨架：组件和图片均使用最简中性占位。
- 不使用 Motion，不添加动画、过渡或 hover 效果。
- 不引入规格表之外的装饰、图标品牌、背景图或组件库。
- 不使用参考截图作为页面素材；页面当前没有任何图片素材。
- 所有姓名、角色、公司、项目与文案均为新写的占位内容。

## 运行

需要 Node.js `^20.19.0` 或 `>=22.12.0`。

```bash
npm install
npm run dev
```

生产构建与预览：

```bash
npm run build
npm run preview
```

## 区块顺序

1. `SiteHeader` — 悬浮胶囊导航
2. `HeroSection` — 头像占位、主标题、简介、主按钮、状态标签
3. `ProjectShowcase` — 三卡项目展示占位
4. `AboutSection` — About 文本与两张拍立得占位
5. `SectionDivider` — 细分隔线
6. `WorkExperience` — 三行工作经历
7. `CaseStudies` — 同风格扩展：项目案例
8. `Services` — 同风格扩展：服务
9. `ContactSection` — 同风格扩展：联系
10. `SiteFooter` — 页脚

其中第 7–9 项是规格表中标记为推断的扩展区块；截图本身只到 Work Experience 结束。

## 当前锁定的设计 Token

- 内容栏：`920px`；阅读宽度：`680px`。
- H1：`72px / 1.05 / 800`，字距 `-0.035em`。
- H2：`28px / 1.2 / 700`，字距 `-0.02em`。
- Lead：`18px / 1.7 / 400`；Body：`16px / 1.7 / 400`。
- Meta：`13px / 1.5 / 500`；Micro：`11px / 1.4 / 600`。
- 区块间距：`144px`；Hero 到轮播：`72px`；导航顶部：`28px`。
- 卡片圆角：`20px`；内层占位：`14px`；胶囊：`999px`；拍立得：`4px`。
- 字体栈已声明 Manrope / Instrument Serif / Caveat，但本版尚未加载字体文件。

完整配置见 `src/styles.css`，占位内容见 `src/data/content.js`。
