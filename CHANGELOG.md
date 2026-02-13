# 更新日志

## v2.0.0 - 2026-02-12

### 🎉 重大更新：内置 Layui 依赖

#### ✨ 新增功能
- **内置版本**：将 Layui 框架完全打包进组件，无需外部引入
- **双版本支持**：提供内置版本和外部依赖版本，满足不同项目需求
- **完整样式**：内置所有 Layui CSS 和字体文件
- **jQuery 支持**：自动处理 Layui 的 jQuery 依赖

#### 📦 构建优化
- 新增 `webpack.external.config.js` 用于构建外部依赖版本
- 新增构建脚本：
  - `npm run build:external` - 构建外部依赖版本
  - `npm run build:all` - 构建所有版本
- 优化打包配置，支持字体文件和 CSS 处理

#### 📊 版本对比

| 版本 | 文件大小 | 依赖要求 | 适用场景 |
|------|----------|----------|----------|
| 内置版本 | ~600KB | 无 | 新项目，未使用 Layui |
| 外部依赖版本 | ~5KB | 需要 Layui | 已使用 Layui 的项目 |

#### 📁 文件结构更新
```
├── src/
│   ├── cycle-calendar.js           # 内置版本源码
│   ├── cycle-calendar-external.js  # 外部依赖版本源码
│   └── layui-custom.js             # Layui 依赖封装
├── dist/
│   ├── cycle-calendar.min.js       # 内置版本（600KB）
│   └── cycle-calendar-external.min.js # 外部依赖版本（5KB）
├── index.html                      # 内置版本演示
├── demo-external.html              # 外部依赖版本演示
└── test-both-versions.html         # 版本对比测试
```

#### 🔧 技术改进
- 使用 Webpack 5 进行模块打包
- 支持 UMD 格式，兼容多种模块系统
- 优化代码压缩和文件处理
- 改进错误处理和调试信息

#### 📖 文档更新
- 更新 README.md，添加双版本使用说明
- 新增版本选择指南
- 添加体积对比和性能建议
- 完善演示页面和测试用例

#### ⚠️ 破坏性变更
- 默认构建现在包含 Layui 依赖
- 如需使用外部依赖版本，请使用 `cycle-calendar-external.min.js`

#### 🎯 使用建议
- **新项目**：推荐使用内置版本，开箱即用
- **已有 Layui 项目**：推荐使用外部依赖版本，避免重复引入
- **体积敏感项目**：使用外部依赖版本 + CDN + gzip 压缩

---

## v1.0.0 - 2026-02-11

### 🎉 首次发布
- 基于 Layui 日期选择器的二次封装
- 支持快捷选项配置
- 支持日期范围限制
- 支持初始值设置
- 提供完整的 API 接口