// pages/login/login.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    account: '',
    password: '',
    remember: false,
    isFormValid: false,
    errorMsg: ''
  },

  onAccountInput(e) {
    const value = e.detail.value.replace(/\s+/g, '')
    this.setData({ account: value })
    this.validateForm()
  },

  onPasswordInput(e) {
    const value = e.detail.value
    this.setData({ password: value })
    this.validateForm()
  },

  onRememberChange(e) {
    this.setData({ remember: e.detail.value.length > 0 })
  },

  validateForm() {
    const { account, password } = this.data
    const isAccountValid = /^1[3-9]\d{9}$/.test(account) || 
                          /^\d{15,18}$/.test(account.replace(/[\sXx]$/g, ''))
    const isPasswordValid = password.length >= 6 && password.length <= 12
    
    this.setData({
      isFormValid: isAccountValid && isPasswordValid,
      errorMsg: ''
    })

    // 只在提交时显示错误，输入时不显示（解决闪烁）
  },

  onLogin() {
    if (!this.data.isFormValid) {
      // 提交时才显示错误
      const { account, password } = this.data
      const isAccountValid = /^1[3-9]\d{9}$/.test(account) || 
                            /^\d{15,18}$/.test(account.replace(/[\sXx]$/g, ''))
      if (!isAccountValid) this.showErrorMessage('请输入有效的手机号或身份证号')
      if (password.length < 6 || password.length > 12) this.showErrorMessage('密码需6-12位')
      return
    }

    wx.showLoading({ title: '登录中...' })
    
    // 模拟登录请求
    setTimeout(() => {
      wx.hideLoading()
      
      // 模拟后端返回的 token
      const mockToken = `USER_${this.data.account}_${Date.now()}`
      
      // 保存登录状态
      wx.setStorageSync('token', mockToken)
      if (this.data.remember) {
        wx.setStorageSync('account', this.data.account)
      } else {
        wx.removeStorageSync('account')
      }
      
      wx.showToast({ title: '登录成功', icon: 'success' })
      wx.switchTab({ url: '/pages/home/home' })
    }, 1500)
  },

  showErrorMessage(msg) {
    this.setData({ errorMsg: msg })
  },
  
  onLoad(options) {
    // 自动登录检查
    const token = wx.getStorageSync('token')
    if (token) {
      wx.switchTab({ url: '/pages/home/home' })
      return
    }

    // 读取缓存的账号
    const account = wx.getStorageSync('account')
    if (account) {
      this.setData({ account, remember: true })
      this.validateForm()
    }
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
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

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