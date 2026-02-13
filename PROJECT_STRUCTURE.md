# CycleCalendar 项目结构

## 📁 最终项目结构

```
cycle-calendar/
├── src/                                    # 源代码目录
│   ├── cycle-calendar.js                   # 内置版本源代码
│   ├── cycle-calendar-external.js          # 外部依赖版本源代码
│   └── layui-custom.js                     # Layui 依赖封装
├── dist/                                   # 构建输出目录
│   ├── cycle-calendar.min.js               # 内置版本（600KB）
│   ├── cycle-calendar-external.min.js      # 外部依赖版本（5KB）
│   └── *.{ttf,woff,woff2,eot,svg}         # Layui 字体文件
├── index.html                              # 内置版本演示页面
├── demo-external.html                      # 外部依赖版本演示页面
├── webpack.config.js                       # 内置版本构建配置
├── webpack.external.config.js             # 外部依赖版本构建配置
├── package.json                            # 项目配置
├── README.md                               # 项目说明
├── CHANGELOG.md                            # 更新日志
└── PROJECT_STRUCTURE.md                   # 项目结构说明（本文件）
```

## 🗑️ 已清理的文件

### 调试和测试页面（已删除）
- `debug-builtin.html`
- `debug-dev.html`
- `debug-simple.html`
- `final-debug.html`
- `final-test.html`
- `quick-test.html`
- `simple-test.html`
- `test-both-versions.html`
- `test-builtin.html`
- `test-final-fix.html`
- `test-fix.html`
- `verify-fix.html`

### 源代码文件（已整理）
- `src/cycle-calendar-simple.js` → 重命名为 `src/cycle-calendar.js`
- `src/cycle-calendar-old.js` → 已删除（旧版本）

### 构建文件（已清理）
- `dist/cycle-calendar.js` → 已删除（开发版本）
- `dist/cycle-calendar.js.map` → 已删除（源映射文件）

## 🎯 保留的核心文件

### 演示页面
- **`index.html`** - 内置版本演示，包含完整功能展示
- **`demo-external.html`** - 外部依赖版本演示，适合已有 Layui 项目

### 构建文件
- **`cycle-calendar.min.js`** - 内置版本（600KB），包含完整 Layui 框架
- **`cycle-calendar-external.min.js`** - 外部依赖版本（5KB），需要外部 Layui

### 配置文件
- **`webpack.config.js`** - 内置版本构建配置
- **`webpack.external.config.js`** - 外部依赖版本构建配置
- **`package.json`** - 项目配置和脚本

### 文档文件
- **`README.md`** - 完整的项目说明和使用指南
- **`CHANGELOG.md`** - 版本更新历史

## 🚀 使用方式

### 内置版本（推荐新项目）
```html
<script src="dist/cycle-calendar.min.js"></script>
<script>
  CycleCalendar.init('#date-picker', {
    onConfirm: function(value) {
      console.log('选择日期:', value);
    }
  });
</script>
```

### 外部依赖版本（推荐已有 Layui 项目）
```html
<!-- 先引入 Layui -->
<link href="https://unpkg.com/layui@2.13.3/dist/css/layui.css" rel="stylesheet">
<script src="https://unpkg.com/layui@2.13.3/dist/layui.js"></script>

<!-- 再引入 CycleCalendar -->
<script src="dist/cycle-calendar-external.min.js"></script>
<script>
  CycleCalendar.init('#date-picker', {
    onConfirm: function(value) {
      console.log('选择日期:', value);
    }
  });
</script>
```

## 📊 文件大小对比

| 文件 | 大小 | 说明 |
|------|------|------|
| cycle-calendar.min.js | ~600KB | 内置完整 Layui 框架 |
| cycle-calendar-external.min.js | ~5KB | 需要外部 Layui |
| 字体文件总计 | ~500KB | Layui 图标字体 |

## 🛠️ 构建命令

```bash
npm run build         # 构建内置版本
npm run build:external # 构建外部依赖版本
npm run build:all     # 构建所有版本
npm run serve         # 启动演示服务器
npm run start         # 构建并启动服务器
```

## 🎉 清理完成

项目现在只保留必要的文件，结构清晰，便于维护和使用。所有调试和测试文件已被移除，只保留核心功能和演示页面。