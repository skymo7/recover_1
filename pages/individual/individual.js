// pages/individual/individual.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      name: '张康复',
      phone: '138****5678',
      gender: 'male',
      age: 45,
      level: 5,
      currentExp: 850,
      nextLevelExp: 1000,
      points: 3250
    },
    medals: [
      {
        id: 1,
        name: '康复新星',
        desc: '完成首次训练',
        icon: 'https://myapp-images-1390328402.cos.ap-guangzhou.myqcloud.com/images/small/10.png',
        lockedIcon: 'https://myapp-images-1390328402.cos.ap-guangzhou.myqcloud.com/images/small/11.png',
        unlocked: true,
        points: 50
      },
      {
        id: 2,
        name: '坚持不懈',
        desc: '连续7天训练',
        icon: 'https://myapp-images-1390328402.cos.ap-guangzhou.myqcloud.com/images/small/3.png',
        lockedIcon: 'https://myapp-images-1390328402.cos.ap-guangzhou.myqcloud.com/images/small/4.png',
        unlocked: true,
        points: 100
      },
      {
        id: 3,
        name: '知识达人',
        desc: '完成10次知识测试',
        icon: 'https://myapp-images-1390328402.cos.ap-guangzhou.myqcloud.com/images/small/5.png',
        lockedIcon: 'https://myapp-images-1390328402.cos.ap-guangzhou.myqcloud.com/images/small/6.png',
        unlocked: false,
        points: 150
      },
      {
        id: 4,
        name: '互助先锋',
        desc: '帮助3位病友',
        icon: 'https://myapp-images-1390328402.cos.ap-guangzhou.myqcloud.com/images/small/3.png',
        lockedIcon: 'https://myapp-images-1390328402.cos.ap-guangzhou.myqcloud.com/images/small/4.png',
        unlocked: false,
        points: 200
      }
    ],
    dailyTasks: [
      {
        id: 1,
        name: '每日训练',
        current: 1,
        total: 1,
        points: 30,
        completed: true
      },
      {
        id: 2,
        name: '知识测试',
        current: 0,
        total: 1,
        points: 20,
        completed: false
      },
      {
        id: 3,
        name: '病友互助',
        current: 0,
        total: 2,
        points: 40,
        completed: false
      }
    ],
    unlockedMedals: 2,
    totalMedals: 4,
    showAchievementModal: false,
    progressWidth:0,
    newAchievement: {}
  },

  onLoad() {
    this.calculateLevelProgress()
  },

  // 计算等级进度
  calculateLevelProgress() {
    const { currentExp, nextLevelExp } = this.data.userInfo
    const levelProgress = Math.round((currentExp / nextLevelExp) * 100)
    this.setData({
      levelProgress,              // 保留纯数字用于显示
      progressWidth: levelProgress + '%'  // 新增：拼接%用于宽度样式
    })
  },

  // 查看训练结果
  viewTrainingResults() {
    wx.navigateTo({
      url: '/pages/training/history'
    })
  },

  // 切换用户
  switchUser() {
    wx.showModal({
      title: '切换用户',
      content: '确定要切换到其他账号吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('token')
          wx.removeStorageSync('userInfo')
          wx.reLaunch({
            url: '/pages/login/login'
          })
        }
      }
    })
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出当前账号吗？',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync()
          wx.reLaunch({
            url: '/pages/login/login'
          })
        }
      }
    })
  },

  // 点击任务
  onTaskClick(e) {
    const task = e.currentTarget.dataset.task
    if (task.completed) {
      wx.showToast({
        title: '任务已完成',
        icon: 'success'
      })
      return
    }

    if (task.name === '知识测试') {
      wx.navigateTo({
        url: '/pages/knowledge/test'
      })
    } else if (task.name === '每日训练') {
      wx.navigateTo({
        url: '/pages/training/plan'
      })
    } else if (task.name === '病友互助') {
      wx.navigateTo({
        url: '/pages/social/help'
      })
    }
  },

  // 点击勋章
  onMedalClick(e) {
    const medal = e.currentTarget.dataset.medal
    if (!medal.unlocked) {
      wx.showToast({
        title: '尚未解锁',
        icon: 'none'
      })
      return
    }
    
    wx.showModal({
      title: medal.name,
      content: medal.desc + '\n\n奖励积分：+' + medal.points,
      showCancel: false
    })
  },

  // 跳转到积分商城
  navigateToShop() {
    wx.navigateTo({
      url: '/pages/shop/index'
    })
  },

  // 模拟成就解锁（用于演示）
  simulateAchievementUnlock() {
    const newAchievement = {
      name: '康复达人',
      desc: '累计完成30次康复训练',
      points: 200
    }
    
    this.setData({
      showAchievementModal: true,
      newAchievement
    })
    
    // 更新用户数据
    const userInfo = this.data.userInfo
    userInfo.points += newAchievement.points
    this.setData({ userInfo })
  },

  // 关闭弹窗
  closeModal() {
    this.setData({ showAchievementModal: false })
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