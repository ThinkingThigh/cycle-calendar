/**
 * 自定义 Layui 构建 - 引入完整的 Layui
 * 注意：由于 Layui 官方只提供完整构建版本，我们引入完整版本
 * 但在实际使用中只使用日期选择器功能
 */

// 引入 Layui CSS
import 'layui/dist/css/layui.css';

// 引入 Layui JS（这会自动执行并挂载到全局）
import 'layui/dist/layui.js';

// 延迟获取 layui 实例，因为它是异步挂载到全局的
function getLayuiInstance() {
  if (typeof window !== 'undefined' && window.layui) {
    return window.layui;
  }
  return null;
}

// 导出一个获取 layui 实例的函数
export default getLayuiInstance();