// pages/register/register.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    username: '',
    phone: '',
    password: '',
    verifyCode: '',
    agreed: false,
    showPassword: false,
    countdown: 0, // 验证码倒计时
    timer: null,
    isFormValid: false,
    errorMsg: ''
  },
  // 输入处理
  onUsernameInput(e) {
    this.setData({ username: e.detail.value })
    this.validateForm()
  },

  onPhoneInput(e) {
    // 只允许输入数字
    const value = e.detail.value.replace(/\D/g, '')
    this.setData({ phone: value })
    this.validateForm()
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value })
    this.validateForm()
  },

  onVerifyCodeInput(e) {
    this.setData({ verifyCode: e.detail.value })
    this.validateForm()
  },

  onAgreementChange(e) {
    this.setData({ 
      agreed: e.detail.value.length > 0 
    })
    this.validateForm()
  },

  // 密码可见性切换
  togglePassword() {
    this.setData({ showPassword: !this.data.showPassword })
  },

  // 获取验证码
  getVerificationCode() {
    if (this.data.countdown > 0) return
    
    if (!/^1[3-9]\d{9}$/.test(this.data.phone)) {
      this.showError('请先输入正确的手机号')
      return
    }

    // 模拟发送验证码
    wx.showLoading({ title: '发送中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ title: '验证码已发送', icon: 'success' })
      
      // 开始倒计时
      this.setData({ countdown: 60 })
      this.data.timer = setInterval(() => {
        this.setData({ countdown: this.data.countdown - 1 })
        if (this.data.countdown <= 0) {
          clearInterval(this.data.timer)
        }
      }, 1000)
    }, 1000)
  },

  // 表单验证
  validateForm() {
    const { username, phone, password, verifyCode, agreed } = this.data
    
    const isUsernameValid = username.length >= 2 && username.length <= 20
    const isPhoneValid = /^1[3-9]\d{9}$/.test(phone)
    const isPasswordValid = password.length >= 6 && password.length <= 20
    const isVerifyCodeValid = /^\d{6}$/.test(verifyCode)
    
    this.setData({
      isFormValid: isUsernameValid && isPhoneValid && isPasswordValid && isVerifyCodeValid && agreed,
      errorMsg: '' // 清空旧错误
    })
  },

  // 注册提交
  onRegister() {
    if (!this.data.isFormValid) {
      // 显示具体错误
      const { username, phone, password, verifyCode, agreed } = this.data
      
      if (username.length < 2) {
        this.showError('用户名至少2个字符')
      } else if (!/^1[3-9]\d{9}$/.test(phone)) {
        this.showError('请输入正确的手机号')
      } else if (password.length < 6) {
        this.showError('密码至少6位')
      } else if (!/^\d{6}$/.test(verifyCode)) {
        this.showError('请输入6位验证码')
      } else if (!agreed) {
        this.showError('请同意用户协议')
      }
      return
    }

    wx.showLoading({ title: '注册中...' })
    
    // 模拟注册请求
    setTimeout(() => {
      wx.hideLoading()
      
      // 模拟注册成功后自动登录
      const token = `USER_${this.data.phone}_${Date.now()}`
      wx.setStorageSync('token', token)
      
      wx.showToast({ 
        title: '注册成功', 
        icon: 'success',
        complete: () => {
          // 注册成功直接跳转到首页
          wx.switchTab({ url: '/pages/home/home' })
        }
      })
    }, 1500)
  },

  showError(msg) {
    this.setData({ errorMsg: msg })
    setTimeout(() => {
      this.setData({ errorMsg: '' })
    }, 2000)
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 检查是否已登录
    const token = wx.getStorageSync('token')
    if (token) {
      wx.switchTab({ url: '/pages/home/home' })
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
    // 清理定时器
    if (this.data.timer) {
      clearInterval(this.data.timer)
    }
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