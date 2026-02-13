// 引入自定义的 Layui 构建
import './layui-custom';

// 动态获取 layui 实例的函数
function getLayui() {
  if (typeof window !== 'undefined' && window.layui) {
    return window.layui;
  }
  return null;
}

/**
 * CycleCalendar - 基于 Layui 日期选择器的二次封装组件
 * 主要功能：快捷选项配置、日期范围设置、回调函数等
 */
class CycleCalendar {
  constructor() {
    this.instances = new Map();
    this.defaultConfig = {
      // 基础配置
      type: 'date',
      format: 'yyyy-MM-dd',
      theme: 'default',
      lang: 'cn',
      
      // 初始值配置
      value: null,           // 初始日期值
      isInitValue: true,     // 是否将初始值填充到输入框
      
      // 快捷选项预设
      shortcutPresets: 'common', // 'common', 'business', 'custom', false
      
      // 日期范围限制
      dateRange: {
        min: null,           // 最小可选日期
        max: null            // 最大可选日期
      },
      
      // 快捷选项配置
      shortcuts: [],
      
      // 回调函数
      onConfirm: null,       // 确认选择回调
      onReady: null,         // 日历准备完成回调
      onClose: null          // 日历关闭回调
    };
  }

  /**
   * 检查 Layui 依赖
   */
  checkLayuiDependency() {
    const layui = getLayui();
    const hasLayui = layui && typeof layui.use === 'function';
    console.log('检查 Layui 依赖:', hasLayui);
    if (!hasLayui) {
      console.error('CycleCalendar: Layui 框架初始化失败');
      return false;
    }
    return true;
  }

  /**
   * 初始化日期选择器
   * @param {string|HTMLElement} elem - 目标元素选择器或DOM元素
   * @param {Object} options - 配置选项
   * @returns {Object} - 实例对象
   */
  init(elem, options = {}) {
    if (!this.checkLayuiDependency()) {
      return null;
    }

    const config = { ...this.defaultConfig, ...options };
    const instanceId = `cycle-calendar-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    console.log('初始化 CycleCalendar:', { elem, config, instanceId });

    try {
      const layuiConfig = this.buildLayuiConfig(elem, config, instanceId);
      const layui = getLayui();
      const instance = layui.laydate.render(layuiConfig);
      
      this.instances.set(instanceId, {
        instance,
        config: layuiConfig,
        elem
      });

      return {
        id: instanceId,
        getValue: () => this.getValue(instanceId),
        setValue: (value) => this.setValue(instanceId, value),
        destroy: () => this.destroy(instanceId)
      };
    } catch (error) {
      console.error('CycleCalendar 初始化失败:', error);
      return null;
    }
  }

  /**
   * 构建 Layui 配置
   */
  buildLayuiConfig(elem, config, instanceId) {
    const layuiConfig = {
      elem: elem,
      type: config.type,
      format: config.format,
      theme: config.theme
    };

    // 设置初始值
    if (config.value) {
      layuiConfig.value = config.value;
      layuiConfig.isInitValue = config.isInitValue;
      console.log('设置初始值:', config.value);
    }

    // 设置日期范围限制
    if (config.dateRange.min) {
      layuiConfig.min = config.dateRange.min;
      console.log('设置最小日期:', config.dateRange.min);
    }
    if (config.dateRange.max) {
      layuiConfig.max = config.dateRange.max;
      console.log('设置最大日期:', config.dateRange.max);
    }

    // 设置快捷选项
    if (config.shortcuts && config.shortcuts.length > 0) {
      layuiConfig.shortcuts = config.shortcuts.map(shortcut => ({
        text: shortcut.text,
        value: () => {
          if (typeof shortcut.value === 'function') {
            return shortcut.value();
          }
          return shortcut.value;
        }
      }));
      console.log('设置快捷选项:', layuiConfig.shortcuts);
    }

    // 设置回调函数
    if (config.onConfirm) {
      layuiConfig.done = function(value, date) {
        console.log('日期确认:', value, date);
        config.onConfirm(value, date);
      };
    }

    if (config.onReady) {
      layuiConfig.ready = config.onReady;
    }

    if (config.onClose) {
      layuiConfig.close = config.onClose;
    }

    console.log('最终 Layui 配置:', layuiConfig);
    return layuiConfig;
  }

  /**
   * 获取指定实例的值
   */
  getValue(instanceId) {
    const instanceData = this.instances.get(instanceId);
    if (instanceData && instanceData.elem) {
      const elem = typeof instanceData.elem === 'string' 
        ? document.querySelector(instanceData.elem)
        : instanceData.elem;
      return elem ? elem.value : '';
    }
    return '';
  }

  /**
   * 设置指定实例的值
   */
  setValue(instanceId, value) {
    const instanceData = this.instances.get(instanceId);
    if (instanceData && instanceData.elem) {
      const elem = typeof instanceData.elem === 'string' 
        ? document.querySelector(instanceData.elem)
        : instanceData.elem;
      if (elem) {
        elem.value = value;
        console.log('设置实例值:', instanceId, value);
      }
    }
  }

  /**
   * 销毁实例
   */
  destroy(instanceId) {
    const instanceData = this.instances.get(instanceId);
    const layui = getLayui();
    if (instanceData && layui && layui.laydate && layui.laydate.unbind) {
      layui.laydate.unbind(instanceId);
    }
    this.instances.delete(instanceId);
  }

  /**
   * 计算相对日期
   * @param {string} baseDate - 基准日期 (YYYY-MM-DD)
   * @param {number} months - 月份偏移量
   * @param {number} days - 天数偏移量
   * @returns {string} - 计算后的日期字符串
   */
  static calculateDate(baseDate, months = 0, days = 0) {
    const date = new Date(baseDate);
    
    if (months !== 0) {
      date.setMonth(date.getMonth() + months);
    }
    
    if (days !== 0) {
      date.setDate(date.getDate() + days);
    }
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  }

  /**
   * 生成常用快捷选项
   * @param {string} baseDate - 基准日期
   * @returns {Array} - 快捷选项数组
   */
  static generateShortcuts(baseDate) {
    return [
      {
        text: '1个月后',
        value: () => CycleCalendar.calculateDate(baseDate, 1, 0)
      },
      {
        text: '3个月后',
        value: () => CycleCalendar.calculateDate(baseDate, 3, 0)
      },
      {
        text: '6个月后',
        value: () => CycleCalendar.calculateDate(baseDate, 6, 0)
      },
      {
        text: '12个月后',
        value: () => CycleCalendar.calculateDate(baseDate, 12, 0)
      }
    ];
  }
}

// 创建全局实例
const cycleCalendar = new CycleCalendar();

// 立即执行函数，确保全局挂载
(function() {
  console.log('开始挂载 CycleCalendar 到全局...');
  
  if (typeof window !== 'undefined') {
    window.CycleCalendar = cycleCalendar;
    console.log('✅ CycleCalendar 已挂载到 window:', typeof window.CycleCalendar);
    console.log('✅ CycleCalendar.init 类型:', typeof window.CycleCalendar.init);
  }
  
  if (typeof global !== 'undefined') {
    global.CycleCalendar = cycleCalendar;
    console.log('✅ CycleCalendar 已挂载到 global');
  }
})();

// 导出
export default cycleCalendar;