/**
 * CycleCalendar - 基于 Layui 日期选择器的二次封装组件（外部依赖版本）
 * 主要功能：快捷选项配置、日期范围设置、回调函数等
 * 
 * 注意：此版本需要外部引入 Layui 框架
 */
class CycleCalendar {
  constructor() {
    this.instances = new Map(); // 存储实例
    this.instanceCounter = 0; // 实例计数器
  }

  /**
   * 默认配置
   */
  get defaultConfig() {
    return {
      type: 'date',
      format: 'yyyy-MM-dd',
      theme: 'default',
      shortcuts: [],
      dateRange: {
        min: null,
        max: null
      },
      value: null, // 初始选择的日期
      isInitValue: true, // 是否为初始值
      onConfirm: null,
      onReady: null,
      onClose: null
    };
  }

  /**
   * 检查 Layui 依赖
   */
  checkLayuiDependency() {
    if (typeof layui === 'undefined') {
      console.error('CycleCalendar: 需要先引入 Layui 框架');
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
    const instanceId = `cycle-calendar-${++this.instanceCounter}`;
    
    console.log('初始化 CycleCalendar:', { elem, config, instanceId });

    // 使用 layui.use 加载 laydate 模块
    layui.use(['laydate'], (laydate) => {
      try {
        const instance = this.buildLayuiConfig(elem, config, config.shortcuts, instanceId);
        this.instances.set(instanceId, instance);
        console.log('CycleCalendar 初始化成功:', instanceId);
      } catch (error) {
        console.error('CycleCalendar 初始化失败:', error);
      }
    });

    return {
      id: instanceId,
      getValue: () => this.getValue(instanceId),
      setValue: (value) => this.setValue(instanceId, value),
      destroy: () => this.destroy(instanceId)
    };
  }

  /**
   * 构建 Layui 配置并渲染组件
   */
  buildLayuiConfig(elem, config, shortcuts, instanceId) {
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
    if (shortcuts && shortcuts.length > 0) {
      layuiConfig.shortcuts = shortcuts.map(shortcut => ({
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

    // 设置准备完成回调
    if (config.onReady) {
      const originalReady = config.onReady;
      layuiConfig.ready = function(date) {
        // 如果设置了初始值，确保日历面板显示正确的月份
        if (config.value) {
          console.log('ready回调 - 初始值:', config.value, '当前显示:', date);
        }
        originalReady.call(this, date);
      };
    } else if (config.value) {
      // 如果没有自定义ready回调但设置了初始值，添加默认的ready回调
      layuiConfig.ready = function(date) {
        console.log('默认ready回调 - 初始值:', config.value, '当前显示:', date);
      };
    }

    // 设置关闭回调
    if (config.onClose) {
      layuiConfig.close = config.onClose;
    }

    // 调试输出最终配置
    console.log('最终 Layui 配置:', layuiConfig);

    // 渲染组件
    const instance = layui.laydate.render(layuiConfig);

    // 如果设置了初始值，确保输入框显示正确的值
    if (config.value && config.isInitValue) {
      const targetElem = typeof elem === 'string' ? document.querySelector(elem) : elem;
      if (targetElem && targetElem.value !== config.value) {
        targetElem.value = config.value;
        console.log('手动设置输入框值:', config.value);
      }
    }

    return instance;
  }

  /**
   * 获取指定实例的值
   */
  getValue(instanceId) {
    const instance = this.instances.get(instanceId);
    if (instance && instance.config && instance.config.elem) {
      const elem = typeof instance.config.elem === 'string' 
        ? document.querySelector(instance.config.elem)
        : instance.config.elem;
      return elem ? elem.value : '';
    }
    return '';
  }

  /**
   * 设置指定实例的值
   */
  setValue(instanceId, value) {
    const instance = this.instances.get(instanceId);
    if (instance && instance.config && instance.config.elem) {
      const elem = typeof instance.config.elem === 'string' 
        ? document.querySelector(instance.config.elem)
        : instance.config.elem;
      if (elem) {
        elem.value = value;
        console.log('设置实例值:', instanceId, value);
      }
    }
  }

  /**
   * 销毁指定实例
   */
  destroy(instanceId) {
    if (this.instances.has(instanceId)) {
      this.instances.delete(instanceId);
      console.log('销毁实例:', instanceId);
    }
  }

  /**
   * 销毁所有实例
   */
  destroyAll() {
    this.instances.clear();
    console.log('销毁所有实例');
  }

  /**
   * 获取所有实例
   */
  getAllInstances() {
    return Array.from(this.instances.keys());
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

// 强制挂载到全局 - 确保在任何情况下都能访问
(function() {
  console.log('开始挂载 CycleCalendar 到全局（外部依赖版本）...');
  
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

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
  module.exports = cycleCalendar;
} else if (typeof define === 'function' && define.amd) {
  define([], () => cycleCalendar);
}