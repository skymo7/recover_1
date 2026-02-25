// components/newbar/newbar.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    title: {      // 标题文本
      type: String,
      value: '康复患者居家训练指导系统'
    },
    fontSize: {   // 标题字体大小（支持动态调整）
      type: Number,
      value: 18
    },
    showBack: {   // 是否显示返回按钮
      type: Boolean,
      value: true
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    statusBarHeight: 0,  // 状态栏高度
    navBarHeight: 0      // 导航栏总高度
  },

  /**
   * 组件的方法列表
   */
  methods: {
    goBack() {
      this.triggerEvent('back') // 向父页面派发自定义事件
    },
    onLoad() {
      // 获取系统信息，同步方式（也可异步，同步更简单）
      const systemInfo = wx.getSystemInfoSync(); 
      this.setData({
        statusBarHeight: systemInfo.statusBarHeight,
      });
    }
  }
})