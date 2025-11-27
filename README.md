# 任务看板 (Task Board)

一个使用 React、TypeScript、Tailwind CSS 构建的轻量级任务看板应用，支持拖拽任务卡片在不同列之间移动。

## 技术栈

- **框架**: React (v18+)
- **语言**: TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS (v3+)
- **拖拽库**: @dnd-kit/core
- **图标库**: lucide-react
- **代码规范**: ESLint, Prettier

## 功能特性

- ✅ 三列看板：待办 (To Do)、进行中 (In Progress)、已完成 (Done)
- ✅ 拖拽移动：任务卡片可在三列之间自由拖拽
- ✅ 新增任务：点击 " + 添加任务 " 按钮，弹出模态框输入任务信息
- ✅ 删除任务：鼠标悬停卡片时显示 " 删除 " 按钮
- ✅ 任务卡片包含：标题、描述、优先级（高/中/低，颜色区分）、创建时间
- ✅ 持久化：任务数据保存在 localStorage，刷新页面后数据不丢失
- ✅ 响应式设计：支持桌面端和移动端

## 安装步骤

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

4. 预览生产版本：
```bash
npm run preview
```

## 项目结构

```
/kanBan
├── public/              # 静态资源
├── src/
│   ├── assets/         # 图片、SVG 等资源
│   ├── components/     # React 组件
│   │   ├── Header.tsx       # 页面头部
│   │   ├── Column.tsx       # 列组件
│   │   ├── TaskCard.tsx     # 任务卡片组件
│   │   └── TaskModal.tsx    # 任务模态框组件
│   ├── hooks/          # 自定义 Hook
│   │   └── useTaskStore.ts  # 任务状态管理
│   ├── types/          # TypeScript 类型定义
│   │   └── index.ts
│   ├── styles/         # 全局样式
│   │   └── globals.css
│   ├── App.tsx         # 根组件
│   └── main.tsx        # 入口文件
├── .eslintrc.cjs       # ESLint 配置
├── .prettierrc         # Prettier 配置
├── package.json        # 项目配置
├── postcss.config.js   # PostCSS 配置
├── tailwind.config.js  # Tailwind CSS 配置
├── tsconfig.json       # TypeScript 配置
└── vite.config.ts      # Vite 配置
```

## 使用说明

1. **添加任务**：点击任意列右上角的 "+" 按钮，填写任务信息后点击 "确认添加"

2. **拖拽任务**：按住任务卡片并拖动到目标列

3. **删除任务**：鼠标悬停在任务卡片上，点击右上角的删除按钮

4. **查看任务详情**：任务卡片显示标题、描述（可选）、优先级和创建时间

## 开发说明

- 代码遵循 ESLint 和 Prettier 规范
- 运行 `npm run lint` 检查代码质量
- 运行 `npm run format` 自动格式化代码

## 许可证

MIT

你是一名前端开发工程师，需要为一个敏捷开发团队构建一个 轻量级的任务看板应用 ，支持多列（如：待办、进行中、已完成），并允许用户 拖拽任务卡片 在不同列之间移动。

三列看板：待办（To Do）、进行中（In Progress）、已完成（Done）

任务卡片包含：

标题（必填）

描述（可选）

优先级（高/中/低，用颜色区分）

创建时间，

新增任务：点击“+ 添加任务”按钮，弹出模态框输入任务信息

拖拽移动：任务卡片可在三列之间自由拖拽

删除任务：鼠标悬停卡片时显示“删除”按钮

持久化：任务数据保存在 localStorage，刷新不丢失