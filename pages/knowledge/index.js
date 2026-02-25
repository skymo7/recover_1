// pages/knowledge/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    currentICD: 'all',
    currentLevel: 'beginner',
    icdCategories: [
      { code: 'M00-M99', name: '肌肉骨骼' },
      { code: 'G00-G99', name: '神经系统' },
      { code: 'I00-I99', name: '循环系统' },
      { code: 'J00-J99', name: '呼吸系统' },
      { code: 'S00-T98', name: '创伤损伤' }
    ],
    knowledgeList: [],
    showAuditModal: false,
    auditStep: 2
  },

  onLoad() {
    this.loadKnowledgeList()
  },

  // 加载知识列表
  loadKnowledgeList() {
    const mockData = [
      {
        id: 1,
        type: 'video',
        typeIcon: '🎬',
        typeTxt: '视频',
        title: '脑卒中早期康复训练标准动作详解',
        summary: '本教程由康复医学专家录制，包含15个标准康复动作的详细讲解与注意事项...',
        cover: 'https://via.placeholder.com/400/667eea/fff?text=视频教程',
        author: { name: '王教授', avatar: 'https://via.placeholder.com/48', isExpert: true },
        views: 2341,
        likes: 456,
        related: [
          { id: 11, title: '康复训练计划制定' },
          { id: 12, title: '家属护理指南' }
        ],
        auditStatus: 'approved',
        auditStatusTxt: '已通过'
      },
      {
        id: 2,
        type: 'graphic',
        typeIcon: '📖',
        typeTxt: '图文',
        title: '骨折术后康复：从卧床到行走的全流程指南',
        summary: '详细记录骨折术后0-12周的康复历程，包含每周训练重点与注意事项...',
        cover: 'https://via.placeholder.com/400/4caf50/fff?text=图文教程',
        author: { name: '康复达人', avatar: 'https://via.placeholder.com/48', isExpert: false },
        views: 1892,
        likes: 234,
        related: [
          { id: 21, title: '骨折饮食调理' },
          { id: 22, title: '康复器械使用' }
        ],
        auditStatus: null
      },
      {
        id: 3,
        type: 'qa',
        typeIcon: '❓',
        typeTxt: '问答',
        title: '专家答疑：康复训练中出现疼痛怎么办？',
        summary: '针对康复训练中常见的疼痛问题，康复医学专家给出专业解答...',
        cover: '',
        author: { name: '李医生', avatar: 'https://via.placeholder.com/48', isExpert: true },
        views: 567,
        likes: 89,
        related: [],
        auditStatus: 'pending',
        auditStatusTxt: '审核中'
      }
    ]
    
    this.setData({ knowledgeList: mockData })
  },

  // 切换ICD分类
  switchICD(e) {
    this.setData({ 
      currentICD: e.currentTarget.dataset.icd,
      knowledgeList: []
    })
    this.loadKnowledgeList()
  },

  // 切换内容等级
  switchLevel(e) {
    this.setData({ 
      currentLevel: e.currentTarget.dataset.level,
      knowledgeList: []
    })
    this.loadKnowledgeList()
  },

  // 查看详情
  viewDetail(e) {
    const item = this.data.knowledgeList.find(i => i.id === e.currentTarget.dataset.id)
    
    // 如果正在审核中，显示审核状态
    if (item.auditStatus === 'pending') {
      this.setData({ 
        showAuditModal: true,
        auditStep: 2 // 模拟当前在第二步
      })
      return
    }
    
    wx.navigateTo({
      url: `/pages/knowledge/detail?id=${e.currentTarget.dataset.id}`
    })
  },

  // 上传康复心得
  uploadExperience() {
    wx.navigateTo({
      url: '/pages/knowledge/upload'
    })
  },

  closeAuditModal() {
    this.setData({ showAuditModal: false })
  },

  preventBubble() {},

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