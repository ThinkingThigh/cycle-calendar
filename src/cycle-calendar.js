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
      
      // 自定义快捷选项
      shortcuts: null,
      
      // 日期范围限制
      dateRange: {
        min: null,
        max: null,
        disabledDates: null
      },
      
      // 回调函数
      onReady: null,
      onChange: null,
      onConfirm: null,
      onClear: null,
      
      // 其他选项
      autoConfirm: true,
      showBottom: true,
      isPreview: true
    };
    
    // 检查 Layui 是否已加载
    this.checkLayuiDependency();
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

    // 合并配置
    const config = this.mergeConfig(options);
    
    // 生成实例ID
    const instanceId = this.generateInstanceId(elem);
    
    // 处理快捷选项
    const shortcuts = this.buildShortcuts(config);
    
    // 构建 Layui 配置
    const layuiConfig = this.buildLayuiConfig(elem, config, shortcuts, instanceId);
    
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
    
    // 保存实例
    this.instances.set(instanceId, {
      instance,
      config,
      elem
    });
    
    return {
      id: instanceId,
      destroy: () => this.destroy(instanceId),
      updateConfig: (newOptions) => this.updateConfig(instanceId, newOptions),
      getValue: () => this.getValue(instanceId),
      setValue: (value) => this.setValue(instanceId, value)
    };
  }

  /**
   * 合并配置选项
   */
  mergeConfig(options) {
    return {
      ...this.defaultConfig,
      ...options,
      dateRange: {
        ...this.defaultConfig.dateRange,
        ...(options.dateRange || {})
      }
    };
  }

  /**
   * 生成实例ID
   */
  generateInstanceId(elem) {
    const elemStr = typeof elem === 'string' ? elem : elem.id || elem.className || 'element';
    return `cycle-calendar-${elemStr}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * 构建快捷选项
   */
  buildShortcuts(config) {
    // 如果禁用快捷选项
    if (config.shortcutPresets === false) {
      return config.shortcuts || [];
    }
    
    // 如果有自定义快捷选项，直接使用
    if (config.shortcuts && Array.isArray(config.shortcuts)) {
      return config.shortcuts;
    }
    
    // 使用预设快捷选项
    return this.getPresetShortcuts(config.shortcutPresets, config.type);
  }

  /**
   * 获取预设快捷选项
   */
  getPresetShortcuts(preset, type) {
    const shortcuts = {
      // 通用快捷选项
      common: {
        date: [
          {
            text: "今天",
            value: () => new Date()
          },
          {
            text: "昨天",
            value: () => {
              const date = new Date();
              date.setDate(date.getDate() - 1);
              return date;
            }
          },
          {
            text: "明天",
            value: () => {
              const date = new Date();
              date.setDate(date.getDate() + 1);
              return date;
            }
          },
          {
            text: "一周前",
            value: () => {
              const date = new Date();
              date.setDate(date.getDate() - 7);
              return date;
            }
          },
          {
            text: "一月前",
            value: () => {
              const date = new Date();
              date.setMonth(date.getMonth() - 1);
              return date;
            }
          }
        ],
        datetime: [
          {
            text: "现在",
            value: () => new Date()
          },
          {
            text: "今天开始",
            value: () => {
              const date = new Date();
              date.setHours(0, 0, 0, 0);
              return date;
            }
          },
          {
            text: "今天结束",
            value: () => {
              const date = new Date();
              date.setHours(23, 59, 59, 999);
              return date;
            }
          },
          {
            text: "昨天开始",
            value: () => {
              const date = new Date();
              date.setDate(date.getDate() - 1);
              date.setHours(0, 0, 0, 0);
              return date;
            }
          }
        ],
        month: [
          {
            text: "本月",
            value: () => new Date()
          },
          {
            text: "上月",
            value: () => {
              const date = new Date();
              date.setMonth(date.getMonth() - 1);
              return date;
            }
          },
          {
            text: "下月",
            value: () => {
              const date = new Date();
              date.setMonth(date.getMonth() + 1);
              return date;
            }
          }
        ],
        year: [
          {
            text: "今年",
            value: () => new Date()
          },
          {
            text: "去年",
            value: () => {
              const date = new Date();
              date.setFullYear(date.getFullYear() - 1);
              return date;
            }
          },
          {
            text: "明年",
            value: () => {
              const date = new Date();
              date.setFullYear(date.getFullYear() + 1);
              return date;
            }
          }
        ]
      },
      
      // 商务快捷选项
      business: {
        date: [
          {
            text: "今天",
            value: () => new Date()
          },
          {
            text: "本周一",
            value: () => {
              const date = new Date();
              const day = date.getDay();
              const diff = date.getDate() - day + (day === 0 ? -6 : 1);
              return new Date(date.setDate(diff));
            }
          },
          {
            text: "本月1号",
            value: () => {
              const date = new Date();
              return new Date(date.getFullYear(), date.getMonth(), 1);
            }
          },
          {
            text: "本季度开始",
            value: () => {
              const date = new Date();
              const quarter = Math.floor(date.getMonth() / 3);
              return new Date(date.getFullYear(), quarter * 3, 1);
            }
          },
          {
            text: "本年开始",
            value: () => {
              const date = new Date();
              return new Date(date.getFullYear(), 0, 1);
            }
          }
        ]
      }
    };
    
    // 处理范围选择的快捷选项
    if (type === 'date' && preset === 'common') {
      return [
        ...shortcuts.common.date,
        {
          text: "最近7天",
          value: () => {
            const end = new Date();
            const start = new Date();
            start.setDate(start.getDate() - 6);
            return [start, end];
          }
        },
        {
          text: "最近30天",
          value: () => {
            const end = new Date();
            const start = new Date();
            start.setDate(start.getDate() - 29);
            return [start, end];
          }
        },
        {
          text: "本月",
          value: () => {
            const date = new Date();
            const start = new Date(date.getFullYear(), date.getMonth(), 1);
            const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
            return [start, end];
          }
        }
      ];
    }
    
    return shortcuts[preset] && shortcuts[preset][type] ? shortcuts[preset][type] : [];
  }

  /**
   * 构建 Layui 配置
   */
  buildLayuiConfig(elem, config, shortcuts, instanceId) {
    const layuiConfig = {
      elem: elem,
      id: instanceId,
      type: config.type,
      format: config.format,
      theme: config.theme,
      lang: config.lang,
      shortcuts: shortcuts,
      autoConfirm: config.autoConfirm,
      showBottom: config.showBottom,
      isPreview: config.isPreview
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
    }
    if (config.dateRange.disabledDates) {
      layuiConfig.disabledDate = config.dateRange.disabledDates;
    }
    
    // 设置回调函数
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
    if (config.onChange) {
      layuiConfig.change = config.onChange;
    }
    if (config.onConfirm) {
      layuiConfig.done = config.onConfirm;
    }
    if (config.onClear) {
      layuiConfig.onClear = config.onClear;
    }
    
    // 调试输出最终配置
    console.log('最终 Layui 配置:', layuiConfig);
    
    return layuiConfig;
  }

  /**
   * 更新配置
   */
  updateConfig(instanceId, newOptions) {
    const instanceData = this.instances.get(instanceId);
    if (!instanceData) {
      console.error('CycleCalendar: 实例不存在');
      return;
    }
    
    // 合并新配置
    const newConfig = this.mergeConfig({
      ...instanceData.config,
      ...newOptions
    });
    
    // 销毁旧实例
    this.destroy(instanceId);
    
    // 重新创建实例
    return this.init(instanceData.elem, newConfig);
  }

  /**
   * 获取值
   */
  getValue(instanceId) {
    const instanceData = this.instances.get(instanceId);
    if (!instanceData) {
      return null;
    }
    
    const elem = typeof instanceData.elem === 'string' 
      ? document.querySelector(instanceData.elem) 
      : instanceData.elem;
    
    return elem ? elem.value : null;
  }

  /**
   * 设置值
   */
  setValue(instanceId, value) {
    const instanceData = this.instances.get(instanceId);
    if (!instanceData) {
      return;
    }
    
    const elem = typeof instanceData.elem === 'string' 
      ? document.querySelector(instanceData.elem) 
      : instanceData.elem;
    
    if (elem) {
      elem.value = value;
    }
  }

  /**
   * 销毁实例
   */
  destroy(instanceId) {
    const instanceData = this.instances.get(instanceId);
    if (instanceData && layui.laydate.unbind) {
      layui.laydate.unbind(instanceId);
    }
    this.instances.delete(instanceId);
  }

  /**
   * 销毁所有实例
   */
  destroyAll() {
    this.instances.forEach((_, instanceId) => {
      this.destroy(instanceId);
    });
  }
}

// 创建全局实例
const cycleCalendar = new CycleCalendar();

// 在浏览器环境中始终挂载到 window
if (typeof window !== 'undefined') {
  window.CycleCalendar = cycleCalendar;
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
  module.exports = cycleCalendar;
} else if (typeof define === 'function' && define.amd) {
  define([], () => cycleCalendar);
}