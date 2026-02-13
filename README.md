# CycleCalendar

基于 Layui 日期选择器的二次封装组件，主要针对快捷选项配置进行了优化。

## 特性

- 🚀 **简单易用**：一行代码即可初始化
- ⚡ **快捷选项**：支持自定义快捷选项配置
- 📦 **完全独立**：内置 Layui 依赖，单文件引入，开箱即用
- 🎨 **内置样式**：无需单独引入 CSS 文件
- 💪 **功能完整**：支持日期范围限制、初始值设置等高级功能

## 安装

我们提供两个版本供您选择：

### 版本 1：内置依赖版本（推荐新项目）

```html
<!-- 只需引入 CycleCalendar，Layui 已内置 -->
<script src="dist/cycle-calendar.min.js"></script>
```

**优点**：开箱即用，无需额外引入 Layui  
**缺点**：文件较大（约 600KB）  
**适用场景**：新项目或未使用 Layui 的项目

### 版本 2：外部依赖版本（推荐已有 Layui 项目）

```html
<!-- 先引入 Layui -->
<link href="https://unpkg.com/layui@2.13.3/dist/css/layui.css" rel="stylesheet">
<script src="https://unpkg.com/layui@2.13.3/dist/layui.js"></script>

<!-- 再引入 CycleCalendar 外部依赖版本 -->
<script src="dist/cycle-calendar-external.min.js"></script>
```

**优点**：文件很小（仅 5KB）  
**缺点**：需要外部引入 Layui  
**适用场景**：已经使用 Layui 的项目

### NPM 安装

```bash
npm install cycle-calendar
```

```javascript
import CycleCalendar from 'cycle-calendar';
```

> **注意**：由于内置了完整的 Layui 框架，打包后的文件大小约为 600KB（压缩后）。如果你的项目已经使用了 Layui，建议使用外部引入的方式以避免重复打包。

## 快速开始

### 引入文件

根据您的项目情况选择对应版本：

**内置版本**：
```html
<!-- 只需引入 CycleCalendar，Layui 和样式已内置 -->
<script src="dist/cycle-calendar.min.js"></script>
```

**外部依赖版本**：
```html
<!-- 先引入 Layui -->
<link href="https://unpkg.com/layui@2.13.3/dist/css/layui.css" rel="stylesheet">
<script src="https://unpkg.com/layui@2.13.3/dist/layui.js"></script>
<!-- 再引入 CycleCalendar -->
<script src="dist/cycle-calendar-external.min.js"></script>
```

### 使用示例

```html
<input type="text" id="date-picker" class="layui-input" placeholder="选择日期">

<script>
layui.use(['laydate'], function() {
  // 设置默认日期和最小可选日期
  const defaultDate = '2026-02-24';  // 默认日期：2月24日
  const minDate = '2026-02-15';      // 最小可选日期：2月15日
  
  const instance = CycleCalendar.init('#date-picker', {
    value: defaultDate,     // 设置初始值为2月24日
    isInitValue: true,      // 将初始值填充到输入框
    dateRange: {
      min: minDate          // 只能选择2月15日及以后的日期（其他日期禁用）
    },
    shortcuts: [
      {
        text: "1个月后",
        value: function() {
          const date = new Date(defaultDate);
          date.setMonth(date.getMonth() + 1);
          return date;
        }
      },
      {
        text: "3个月后",
        value: function() {
          const date = new Date(defaultDate);
          date.setMonth(date.getMonth() + 3);
          return date;
        }
      },
      {
        text: "6个月后",
        value: function() {
          const date = new Date(defaultDate);
          date.setMonth(date.getMonth() + 6);
          return date;
        }
      },
      {
        text: "12个月后",
        value: function() {
          const date = new Date(defaultDate);
          date.setMonth(date.getMonth() + 12);
          return date;
        }
      }
    ],
    onConfirm: function(value, date) {
      console.log('选择的日期:', value);
    }
  });
});
</script>
```

## 配置选项

### 配置选项

| 参数 | 类型 | 说明 |
|------|------|------|
| `value` | string/Date | 初始日期值 |
| `isInitValue` | boolean | 是否将初始值填充到输入框 |
| `dateRange.min` | number | 最小可选日期（相对天数，0=今天） |
| `dateRange.max` | number | 最大可选日期（相对天数） |
| `shortcuts` | Array | 快捷选项数组 |
| `onConfirm` | Function | 确认选择回调 |

### 核心特性

- ✅ **初始值设置**：可设置默认选中的日期
- ✅ **范围限制**：禁用指定日期之前的所有日期
- ✅ **快捷选项**：1个月、3个月、6个月、12个月后
- ✅ **实例管理**：支持获取值、设置值等操作

## 开发和演示

### 开发模式

```bash
npm install           # 安装依赖
npm run build         # 构建内置版本
npm run build:external # 构建外部依赖版本
npm run build:all     # 构建所有版本
npm run serve         # 启动服务器并自动打开浏览器
```

或者使用一键启动：

```bash
npm run start         # 构建内置版本并启动服务器
```

### 开发文件监听

如果需要在开发过程中监听文件变化并自动重新构建：

```bash
# 终端1：监听文件变化并重新构建
npm run dev

# 终端2：启动演示服务器
npm run serve
```

演示页面地址：
- 内置版本：`http://localhost:8080/index.html`
- 外部依赖版本：`http://localhost:8080/demo-external.html`

## 打包说明

### 内置依赖
- **Layui 2.13.3**：完整的 Layui 框架
- **jQuery**：Layui 的依赖库
- **完整样式**：包含所有 Layui CSS 和字体文件

### 体积对比

| 版本 | 文件大小 | 依赖 | 适用场景 |
|------|----------|------|----------|
| 内置版本 | ~600KB | 无 | 新项目，未使用 Layui |
| 外部依赖版本 | ~5KB | 需要 Layui | 已使用 Layui 的项目 |

**内置版本详情**：
- 压缩后大小：约 600KB
- 包含字体文件：约 200KB  
- 核心 JS 代码：约 400KB

### 优化建议
如果你的项目对体积敏感，可以考虑：
1. 使用 CDN 方式引入 Layui，然后使用外部依赖版本
2. 启用 gzip 压缩（可减少 60-70% 传输体积）
3. 使用懒加载方式按需引入

## 文件结构

```
cycle-calendar/
├── src/
│   ├── cycle-calendar.js           # 主组件源代码（内置版本）
│   ├── cycle-calendar-external.js  # 主组件源代码（外部依赖版本）
│   └── layui-custom.js             # Layui 依赖封装
├── dist/
│   ├── cycle-calendar.min.js       # 内置版本（600KB）
│   └── cycle-calendar-external.min.js # 外部依赖版本（5KB）
├── index.html                      # 内置版本演示页面
├── demo-external.html              # 外部依赖版本演示页面
├── webpack.config.js               # 内置版本构建配置
├── webpack.external.config.js     # 外部依赖版本构建配置
└── README.md
```

## 许可证

MIT License