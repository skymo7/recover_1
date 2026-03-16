// pages/home/home.js
Page({

  data: {
    userInfo: {}
  },

  onLoad() {
    // 检查登录状态
    const token = wx.getStorageSync('token')
    if (!token) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }
    
    // 获取用户信息
    this.setData({
      userInfo: wx.getStorageSync('userInfo') || {}
    })
  },

  // 卡片点击导航
  navigateTo(e) {
    const page = e.currentTarget.dataset.page
    
    const pageMap = {
      register: { url: '/pages/patient/register', isTab: false },
      training: { url: '/pages/load/load', isTab: true },        // tabBar 页面
      results: { url: '/pages/results/feedback', isTab: false },
      knowledge: { url: '/pages/knowledge/index', isTab: false }
    }
    
    const target = pageMap[page]
    if (!target) {
      wx.showToast({ title: '功能开发中', icon: 'none' })
      return
    }
    
    // 根据类型选择跳转方式
    if (target.isTab) {
      wx.switchTab({ url: target.url })
    } else {
      wx.navigateTo({ url: target.url })
    }
  },

  // 下拉刷新
  onPullDownRefresh() {
    // 重新获取用户信息
    this.setData({
      userInfo: wx.getStorageSync('userInfo') || {}
    })
    wx.stopPullDownRefresh()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})