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
        level: 'beginner',
        title: '脑卒中早期康复训练标准动作详解',
        summary: '本教程由康复医学专家录制，包含15个标准康复动作的详细讲解与注意事项...',
        cover: '/pages/small/1.png',
        author: { name: '王教授', avatar: '/images/default-avatar.png', isExpert: true },
        views: 2341,
        likes: 456,
        related: [
          { id: 11, title: '康复训练计划制定' },
          { id: 12, title: '家属护理指南' }
        ],
        auditStatus: 'approved',
        auditStatusTxt: '已通过',
        icdCode: 'G00-G99'
      },
      {
        id: 2,
        type: 'graphic',
        typeIcon: '📖',
        typeTxt: '图文',
        level: 'intermediate',
        title: '骨折术后康复：从卧床到行走的全流程指南',
        summary: '详细记录骨折术后0-12周的康复历程，包含每周训练重点与注意事项...',
        cover: '/pages/small/2.png',
        author: { name: '康复达人', avatar: '/images/default-avatar.png', isExpert: false },
        views: 1892,
        likes: 234,
        related: [
          { id: 21, title: '骨折饮食调理' },
          { id: 22, title: '康复器械使用' }
        ],
        auditStatus: null,
        icdCode: 'S00-T98'
      },
      {
        id: 3,
        type: 'qa',
        typeIcon: '❓',
        typeTxt: '问答',
        level: 'expert',
        title: '专家答疑：康复训练中出现疼痛怎么办？',
        summary: '针对康复训练中常见的疼痛问题，康复医学专家给出专业解答...',
        cover: '',
        author: { name: '李医生', avatar: '/images/default-avatar.png', isExpert: true },
        views: 567,
        likes: 89,
        related: [],
        auditStatus: 'pending',
        auditStatusTxt: '审核中',
        icdCode: 'M00-M99'
      },
      {
        id: 4,
        type: 'video',
        typeIcon: '🎬',
        typeTxt: '视频',
        level: 'beginner',
        title: '关节置换术后康复训练指南',
        summary: '本视频详细介绍了关节置换术后的康复训练方法，帮助患者快速恢复关节功能...',
        cover: '/pages/small/3.png',
        author: { name: '张医生', avatar: '/images/default-avatar.png', isExpert: true },
        views: 1567,
        likes: 321,
        related: [
          { id: 41, title: '关节置换术后护理' },
          { id: 42, title: '康复训练常见问题' }
        ],
        auditStatus: 'approved',
        auditStatusTxt: '已通过',
        icdCode: 'M00-M99'
      },
      {
        id: 5,
        type: 'graphic',
        typeIcon: '📖',
        typeTxt: '图文',
        level: 'intermediate',
        title: '脊柱损伤康复训练方案',
        summary: '针对脊柱损伤患者的康复训练方案，包含不同阶段的训练重点和注意事项...',
        cover: '/pages/small/4.png',
        author: { name: '脊柱康复专家', avatar: '/images/default-avatar.png', isExpert: true },
        views: 987,
        likes: 156,
        related: [
          { id: 51, title: '脊柱损伤护理要点' },
          { id: 52, title: '康复辅助器具选择' }
        ],
        auditStatus: null,
        icdCode: 'S00-T98'
      },
      {
        id: 6,
        type: 'qa',
        typeIcon: '❓',
        typeTxt: '问答',
        level: 'expert',
        title: '专家答疑：如何制定个性化康复计划？',
        summary: '康复医学专家分享如何根据患者的具体情况制定个性化的康复训练计划...',
        cover: '',
        author: { name: '康复医学教授', avatar: '/images/default-avatar.png', isExpert: true },
        views: 789,
        likes: 123,
        related: [],
        auditStatus: 'approved',
        auditStatusTxt: '已通过',
        icdCode: 'all'
      }
    ]
    
    // 根据当前选择的ICD分类和内容等级过滤数据
    let filteredData = mockData;
    
    if (this.data.currentICD !== 'all') {
      filteredData = filteredData.filter(item => item.icdCode === this.data.currentICD || item.icdCode === 'all');
    }
    
    if (this.data.currentLevel) {
      filteredData = filteredData.filter(item => item.level === this.data.currentLevel);
    }
    
    this.setData({ knowledgeList: filteredData })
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

  // 搜索功能
  onSearch(e) {
    const keyword = e.detail.value;
    // 实际项目中，这里应该调用后端API来搜索相关内容
    console.log('搜索关键词:', keyword);
    // 模拟搜索结果
    this.loadKnowledgeList();
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadKnowledgeList();
    wx.stopPullDownRefresh();
  },

  // 上拉加载更多
  onReachBottom() {
    // 实际项目中，这里应该调用后端API来加载更多数据
    console.log('加载更多数据');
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