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
    mutualTasks: [], // 互助任务系统
    chatList: [], // 聊天列表
    hotTopics: [] // 热门话题
  },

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
        { id: 1, name: '李康复', avatar: '/images/default-avatar.png', disease: '脑卒中', stage: '恢复期', matchScore: 95 },
        { id: 2, name: '王坚持', avatar: '/images/default-avatar.png', disease: '脑卒中', stage: '恢复期', matchScore: 88 },
        { id: 3, name: '张努力', avatar: '/images/default-avatar.png', disease: '骨折康复', stage: '中期', matchScore: 82 }
      ],
      hotGroups: [
        { id: 1, name: '脑卒中康复交流', cover: '/pages/small/1.png', heat: '2.3万', members: 1256 },
        { id: 2, name: '骨折康复日记', cover: '/pages/small/2.png', heat: '1.8万', members: 892 },
        { id: 3, name: '康复训练打卡', cover: '/pages/small/3.png', heat: '1.2万', members: 2341 },
        { id: 4, name: '专家在线答疑', cover: '/pages/small/4.png', heat: '9千', members: 567 }
      ],
      moments: this.generateMoments(),
      unreadCount: 5,
      mutualTasks: [
        { id: 1, title: '帮助记录康复训练视频', reward: 10, status: '待接取', publisher: '康复小白' },
        { id: 2, title: '分享骨折康复经验', reward: 15, status: '进行中', publisher: '骨折勇士' },
        { id: 3, title: '陪伴康复训练', reward: 20, status: '已完成', publisher: '康复路上' }
      ],
      chatList: [
        { id: 1, name: '康复达人', avatar: '/images/default-avatar.png', lastMessage: '今天的训练完成了吗？', time: '10分钟前', unread: 2 },
        { id: 2, name: '李康复', avatar: '/images/default-avatar.png', lastMessage: '分享一个好的康复方法', time: '1小时前', unread: 0 },
        { id: 3, name: '专家在线', avatar: '/images/default-avatar.png', lastMessage: '您的康复计划已更新', time: '昨天', unread: 1 }
      ],
      hotTopics: [
        { id: 1, title: '如何提高康复训练的效果？', heat: '1.2万', replies: 345 },
        { id: 2, title: '分享我的康复历程', heat: '8千', replies: 213 },
        { id: 3, title: '康复器材推荐', heat: '6千', replies: 156 }
      ]
    })
  },

  generateMoments() {
    return [
      {
        id: 1,
        author: { name: '康复达人', avatar: '/images/default-avatar.png', credit: 856 },
        time: '10分钟前',
        content: '今天完成了30分钟的步态训练，感觉腿部力量明显增强了！坚持就是胜利💪',
        filtered: false,
        media: [
          { url: '/pages/small/5.png' }
        ],
        likes: 23,
        comments: 8,
        liked: false
      },
      {
        id: 2,
        author: { name: '小李康复中', avatar: '/images/default-avatar.png', credit: 423 },
        time: '1小时前',
        content: '分享一个实用的康复动作，医生说我进步很快',
        filtered: true,
        media: [
          { url: '/pages/small/6.png' },
          { url: '/pages/small/1.png' },
          { url: '/pages/small/2.png' }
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
  
  // 接取任务
  acceptTask(e) {
    const taskId = e.currentTarget.dataset.id;
    wx.showToast({ 
      title: '任务接取成功', 
      icon: 'success' 
    });
    // 实际项目中，这里应该调用后端API来更新任务状态
  },
  
  // 查看话题
  viewTopic(e) {
    const topicId = e.currentTarget.dataset.id;
    wx.navigateTo({ 
      url: `/pages/social/topic-detail?id=${topicId}` 
    });
  },
  
  // 查看所有聊天
  viewAllChats() {
    wx.navigateTo({ 
      url: '/pages/social/chat-list' 
    });
  },
  
  // 进入聊天
  enterChat(e) {
    const chatId = e.currentTarget.dataset.id || '';
    wx.navigateTo({ 
      url: `/pages/social/chat?id=${chatId}` 
    });
  },
  
  // 搜索功能
  onSearch(e) {
    const keyword = e.detail.value;
    // 实际项目中，这里应该调用后端API来搜索相关内容
    console.log('搜索关键词:', keyword);
  },
  
  // 预览图片
  previewImage(e) {
    const urls = e.currentTarget.dataset.urls.map(item => item.url);
    const current = e.currentTarget.dataset.current;
    wx.previewImage({
      current: current,
      urls: urls
    });
  },
  
  // 播放语音
  playVoice(e) {
    const url = e.currentTarget.dataset.url;
    // 实际项目中，这里应该使用 wx.createInnerAudioContext 来播放语音
    console.log('播放语音:', url);
  },
  
  // 查看动态详情
  viewMoment(e) {
    const momentId = e.currentTarget.dataset.id;
    wx.navigateTo({ 
      url: `/pages/social/moment-detail?id=${momentId}` 
    });
  },
  
  // 查看用户资料
  viewProfile(e) {
    const userId = e.currentTarget.dataset.id;
    wx.navigateTo({ 
      url: `/pages/social/profile?id=${userId}` 
    });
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