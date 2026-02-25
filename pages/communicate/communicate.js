// pages/communicate/communicate.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    currentTag: 'all',
    diseaseTags: [
      { id: 'stroke', name: '脑卒中' },
      { id: 'fracture', name: '骨折康复' },
      { id: 'spine', name: '脊柱损伤' },
      { id: 'joint', name: '关节置换' }
    ],
    recommendedFriends: [],
    hotGroups: [],
    moments: [],
    unreadCount: 0,
    showCareModal: false,
    careContent: {},

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    this.loadData()
    this.checkLastLogin()
  },

  // 加载数据
  loadData() {
    // 模拟推荐病友（基于疾病标签和病程阶段匹配）
    this.setData({
      recommendedFriends: [
        { id: 1, name: '李康复', avatar: 'https://via.placeholder.com/100', disease: '脑卒中', stage: '恢复期', matchScore: 95 },
        { id: 2, name: '王坚持', avatar: 'https://via.placeholder.com/100', disease: '脑卒中', stage: '恢复期', matchScore: 88 },
        { id: 3, name: '张努力', avatar: 'https://via.placeholder.com/100', disease: '骨折康复', stage: '中期', matchScore: 82 }
      ],
      hotGroups: [
        { id: 1, name: '脑卒中康复交流', cover: 'https://via.placeholder.com/300', heat: '2.3万', members: 1256 },
        { id: 2, name: '骨折康复日记', cover: 'https://via.placeholder.com/300', heat: '1.8万', members: 892 },
        { id: 3, name: '康复训练打卡', cover: 'https://via.placeholder.com/300', heat: '1.2万', members: 2341 },
        { id: 4, name: '专家在线答疑', cover: 'https://via.placeholder.com/300', heat: '9千', members: 567 }
      ],
      moments: this.generateMoments(),
      unreadCount: 5
    })
  },

  generateMoments() {
    return [
      {
        id: 1,
        author: { name: '康复达人', avatar: 'https://via.placeholder.com/80', credit: 856 },
        time: '10分钟前',
        content: '今天完成了30分钟的步态训练，感觉腿部力量明显增强了！坚持就是胜利💪',
        filtered: false,
        media: [
          { url: 'https://via.placeholder.com/400' }
        ],
        likes: 23,
        comments: 8,
        liked: false
      },
      {
        id: 2,
        author: { name: '小李康复中', avatar: 'https://via.placeholder.com/80', credit: 423 },
        time: '1小时前',
        content: '分享一个实用的康复动作，医生说我进步很快',
        filtered: true,
        media: [
          { url: 'https://via.placeholder.com/200' },
          { url: 'https://via.placeholder.com/200' },
          { url: 'https://via.placeholder.com/200' }
        ],
        voice: { url: 'voice.mp3', duration: 15 },
        likes: 45,
        comments: 12,
        liked: true
      }
    ]
  },

  // 检查上次登录时间（关怀提醒）
  checkLastLogin() {
    const lastLogin = wx.getStorageSync('lastLoginTime')
    const now = Date.now()
    
    if (lastLogin) {
      const daysDiff = Math.floor((now - lastLogin) / (1000 * 60 * 60 * 24))
      
      if (daysDiff >= 3) {
        // 触发关怀提醒
        this.setData({
          showCareModal: true,
          careContent: {
            image: 'https://via.placeholder.com/400',
            title: '欢迎回来，康复伙伴！',
            desc: '您已离开3天，社区里有15位病友在关心您的康复进展，快来看看他们的鼓励吧！'
          }
        })
      }
    }
    
    // 更新登录时间
    wx.setStorageSync('lastLoginTime', now)
  },

  // 切换疾病标签
  switchTag(e) {
    this.setData({ currentTag: e.currentTarget.dataset.tag })
    // 重新加载匹配的病友和内容
    this.loadData()
  },

  // 添加好友
  addFriend(e) {
    wx.showToast({ title: '已发送申请', icon: 'success' })
  },

  // 进入聊天
  enterChat() {
    wx.navigateTo({ url: '/pages/social/chat-list' })
  },

  // 创建小组
  createGroup() {
    wx.navigateTo({ url: '/pages/social/create-group' })
  },

  // 进入小组
  enterGroup(e) {
    wx.navigateTo({ url: `/pages/social/group-detail?id=${e.currentTarget.dataset.id}` })
  },

  // 点赞
  toggleLike(e) {
    const id = e.currentTarget.dataset.id
    const moments = this.data.moments.map(m => {
      if (m.id === id) {
        m.liked = !m.liked
        m.likes += m.liked ? 1 : -1
      }
      return m
    })
    this.setData({ moments })
  },

  // 关闭关怀弹窗
  closeCareModal() {
    this.setData({ showCareModal: false })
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
}})