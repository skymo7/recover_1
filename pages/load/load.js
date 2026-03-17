// pages/load/load.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    mediaFiles: [],           // 媒体文件列表
    autoUpload: true,         // 是否自动上传
    uploadStatus: 'ready',    // ready, uploading, success, error
    uploadProgress: 0,        // 上传进度 0-100
    showMediaOptions: false,  // 是否显示媒体选择弹窗
    patientInfo: {            // 患者信息
      diseaseName: '关节炎',
      severity: '中度',
      physicalCondition: '良好',
      prevention: '避免过度运动，保持关节温暖'
    },
    recommendedTraining: [     // 推荐训练方法
      {
        title: '关节活动度训练',
        description: '每天进行3次，每次10-15分钟，缓慢活动关节，避免剧烈运动'
      },
      {
        title: '肌肉力量训练',
        description: '进行轻度的肌肉收缩训练，增强关节周围肌肉力量'
      },
      {
        title: '平衡训练',
        description: '进行单脚站立等平衡训练，提高身体稳定性'
      }
    ]
  },
  onLoad() {
    // 检查是否有未上传的文件
    const tempFiles = wx.getStorageSync('tempTrainingFiles')
    if (tempFiles) {
      this.setData({ mediaFiles: tempFiles })
    }
    
    // 这里可以添加从后端获取患者信息和推荐训练方法的逻辑
    // 模拟从后端获取数据
    this.fetchPatientInfo()
    this.fetchRecommendedTraining()
  },
  
  // 获取患者信息
  fetchPatientInfo() {
    // 实际项目中，这里应该从后端API获取数据
    // 模拟数据
    const patientInfo = {
      diseaseName: '关节炎',
      severity: '中度',
      physicalCondition: '良好',
      prevention: '避免过度运动，保持关节温暖'
    }
    this.setData({ patientInfo })
  },
  
  // 获取推荐训练方法
  fetchRecommendedTraining() {
    // 实际项目中，这里应该从后端API获取数据
    // 模拟数据
    const recommendedTraining = [
      {
        title: '关节活动度训练',
        description: '每天进行3次，每次10-15分钟，缓慢活动关节，避免剧烈运动'
      },
      {
        title: '肌肉力量训练',
        description: '进行轻度的肌肉收缩训练，增强关节周围肌肉力量'
      },
      {
        title: '平衡训练',
        description: '进行单脚站立等平衡训练，提高身体稳定性'
      }
    ]
    this.setData({ recommendedTraining })
  },

  // 开始训练记录
  onStartTraining() {
    this.setData({ showMediaOptions: true })
  },

  // 关闭弹窗
  onCloseModal() {
    this.setData({ showMediaOptions: false })
  },

  // 阻止弹窗内部冒泡
  preventBubble() {
    // 空函数，用于 catchtap
  },

  // 选择媒体类型
  chooseMedia(e) {
    const type = e.currentTarget.dataset.type
    const isVideo = type === 'video'
    
    this.setData({ showMediaOptions: false })
    
    wx.chooseMedia({
      count: isVideo ? 1 : 3, // 视频最多1个，图片最多3个
      mediaType: [isVideo ? 'video' : 'image'],
      sourceType: ['camera', 'album'],
      maxDuration: 60, // 视频最长60秒
      camera: 'back',
      success: (res) => {
        const newFiles = res.tempFiles.map(file => ({
          tempFilePath: file.tempFilePath,
          type: isVideo ? 'video' : 'image',
          size: file.size,
          duration: file.duration ? this.formatDuration(file.duration) : null
        }))
        
        const allFiles = [...this.data.mediaFiles, ...newFiles]
        this.setData({ mediaFiles: allFiles })
        
        // 保存到本地缓存
        wx.setStorageSync('tempTrainingFiles', allFiles)
        
        // 自动上传
        if (this.data.autoUpload) {
          this.startUpload()
        }
      },
      fail: (err) => {
        console.error('选择媒体失败:', err)
      }
    })
  },

  // 格式化时长
  formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  },

  // 删除媒体文件
  onDeleteMedia(e) {
    const index = e.currentTarget.dataset.index
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个训练记录吗？',
      success: (res) => {
        if (res.confirm) {
          const mediaFiles = this.data.mediaFiles.slice()
          mediaFiles.splice(index, 1)
          this.setData({ mediaFiles })
          wx.setStorageSync('tempTrainingFiles', mediaFiles)
          
          // 如果删完所有文件，重置状态
          if (mediaFiles.length === 0) {
            this.setData({ uploadStatus: 'ready' })
          }
        }
      }
    })
  },

  // 切换自动上传
  onAutoUploadChange(e) {
    this.setData({ autoUpload: e.detail.value })
  },

  // 手动上传
  onManualUpload() {
    this.startUpload()
  },

  // 开始上传
  startUpload() {
    if (this.data.mediaFiles.length === 0) {
      wx.showToast({ title: '请先选择训练记录', icon: 'none' })
      return
    }
    
    this.setData({ 
      uploadStatus: 'uploading',
      uploadProgress: 0
    })

    // 模拟上传（实际使用 wx.uploadFile）
    this.simulateUpload()
  },

  // 模拟上传过程
  simulateUpload() {
    let progress = 0
    const timer = setInterval(() => {
      progress += Math.random() * 20
      if (progress >= 100) {
        progress = 100
        clearInterval(timer)
        
        // 上传完成
        setTimeout(() => {
          this.setData({ 
            uploadStatus: 'success',
            uploadProgress: 100
          })
          
          // 清空缓存
          wx.removeStorageSync('tempTrainingFiles')
          
          // 2秒后隐藏成功状态
          setTimeout(() => {
            this.setData({ 
              uploadStatus: 'ready',
              uploadProgress: 0,
              mediaFiles: [] // 清空列表
            })
          }, 2000)
        }, 500)
      }
      
      this.setData({ uploadProgress: Math.round(progress) })
    }, 300)
  },

  // 查看历史记录
  onViewHistory() {
    wx.navigateTo({
      url: '/pages/results/feedback'
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  // onLoad(options) {

  // },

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