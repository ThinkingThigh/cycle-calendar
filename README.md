# CycleCalendar

基于 Layui 日期选择器的二次封装组件，主要针对快捷选项配置进行了优化。

## 特性

- 🚀 **简单易用**：一行代码即可初始化
- ⚡ **快捷选项**：支持自定义快捷选项配置
- 📦 **独立打包**：单文件引入，无需额外依赖（除 Layui 外）

## 安装

### 直接引入

```html
<!-- 引入 Layui -->
<link href="https://unpkg.com/layui@2.13.3/dist/css/layui.css" rel="stylesheet">
<script src="https://unpkg.com/layui@2.13.3/dist/layui.js"></script>

<!-- 引入 CycleCalendar -->
<script src="dist/cycle-calendar.min.js"></script>
```

### NPM 安装

```bash
npm install cycle-calendar
```

```javascript
import CycleCalendar from 'cycle-calendar';
```

## 快速开始

### 引入文件

```html
<!-- 引入 Layui -->
<link href="https://unpkg.com/layui@2.13.3/dist/css/layui.css" rel="stylesheet">
<script src="https://unpkg.com/layui@2.13.3/dist/layui.js"></script>

<!-- 引入 CycleCalendar -->
<script src="dist/cycle-calendar.min.js"></script>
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
npm install
npm run build    # 构建组件
npm run serve    # 启动服务器并自动打开浏览器
```

或者使用一键启动：

```bash
npm run start    # 构建并启动服务器
```

### 开发文件监听

如果需要在开发过程中监听文件变化并自动重新构建：

```bash
# 终端1：监听文件变化并重新构建
npm run dev

# 终端2：启动演示服务器
npm run serve
```

演示页面地址：`http://localhost:8080/`

## 文件结构

```
cycle-calendar/
├── src/cycle-calendar.js      # 源代码
├── dist/cycle-calendar.min.js # 生产版本
├── index.html                 # 演示页面
└── README.md
```

## 许可证

MIT License