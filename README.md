# TypeScript Vite React PicoCSS Demo

这个 Demo 演示如何用 `Vite + React + PicoCSS` 快速搭一个几乎零自定义样式的页面原型。

## 快速开始

### 环境要求

- Node.js 18+
- pnpm

### 运行

```bash
pnpm install
pnpm run dev
```

### 构建

```bash
pnpm run build
```

## 注意事项

- 这里直接使用 `@picocss/pico` 默认样式。
- 页面几乎不写自定义 CSS，重点展示 PicoCSS 的原生观感。

## 教程

1. 入口文件 [src/main.tsx](./src/main.tsx) 里直接引入 `@picocss/pico`，全局样式立即生效。
2. 页面主体在 [src/App.tsx](./src/App.tsx)，主要使用 `main`、`section`、`article`、`form`、`table` 等语义化标签。
3. `container`、`grid` 这些 PicoCSS class 已足够支撑常见 Demo 布局，不需要额外搭 CSS 系统。
