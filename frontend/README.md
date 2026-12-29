# personal-blog

个人博客，基于 React + TypeScript + Sass Module + Vite + pnpm。

```
pnpm install   # 安装依赖
pnpm dev       # 本地开发
pnpm build     # 生产构建
pnpm preview   # 预览构建产物
pnpm typecheck # 类型检查
pnpm lint      # 代码检查
pnpm run deploy  # 构建并强制推送到 GitHub Pages
```

## 组件目录约定

每个组件一个文件夹，以组件名命名，只被某个页面使用的组件放在该页面的 `components` 下：

```
Header/
├── index.tsx          # 组件
├── index.d.ts         # 类型，通过 import type { ... } from "./index.d" 引入
└── index.module.scss  # 样式
```

没有自定义类型的组件不需要 `index.d.ts`。
