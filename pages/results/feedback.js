// pages/results/feedback.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    timeFilterOptions: ['全部时间', '最近一周', '最近一个月', '最近三个月', '最近半年'],
    timeFilterIndex: 0,
    diseaseFilterOptions: ['全部疾病', '脑卒中', '骨折康复', '脊柱损伤', '关节置换'],
    diseaseFilterIndex: 0,
    historyRecords: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadHistoryRecords();
  },

  // 加载历史记录
  loadHistoryRecords() {
    // 模拟历史记录数据
    const mockData = [
      {
        id: 1,
        date: '2026-03-15',
        time: '14:30',
        trainingType: '关节活动度训练',
        diseaseType: '关节炎',
        patientMedia: [
          {
            type: 'video',
            url: '/pages/small/1.png',
            duration: '01:25'
          },
          {
            type: 'image',
            url: '/pages/small/2.png'
          }
        ],
        doctorFeedback: {
          doctor: {
            name: '王医生',
            avatar: '/images/default-avatar.png',
            title: '康复医学专家'
          },
          content: '训练动作基本正确，但关节活动范围可以再增大一些。建议每天增加5分钟的训练时间，注意保持正确的姿势。',
          media: [
            {
              type: 'video',
              url: '/pages/small/3.png',
              duration: '00:45'
            }
          ]
        }
      },
      {
        id: 2,
        date: '2026-03-10',
        time: '10:15',
        trainingType: '肌肉力量训练',
        diseaseType: '关节炎',
        patientMedia: [
          {
            type: 'image',
            url: '/pages/small/4.png'
          },
          {
            type: 'image',
            url: '/pages/small/5.png'
          }
        ],
        doctorFeedback: {
          doctor: {
            name: '王医生',
            avatar: '/images/default-avatar.png',
            title: '康复医学专家'
          },
          content: '肌肉力量有所提升，继续保持。建议增加一些平衡训练，以提高整体稳定性。',
          media: []
        }
      },
      {
        id: 3,
        date: '2026-03-05',
        time: '16:45',
        trainingType: '平衡训练',
        diseaseType: '脑卒中',
        patientMedia: [
          {
            type: 'video',
            url: '/pages/small/6.png',
            duration: '02:10'
          }
        ],
        doctorFeedback: {
          doctor: {
            name: '李医生',
            avatar: '/images/default-avatar.png',
            title: '神经康复专家'
          },
          content: '平衡能力有明显进步，但在单脚站立时仍需注意保持核心稳定。建议增加眼睛闭合的平衡训练，以进一步提高平衡能力。',
          media: [
            {
              type: 'image',
              url: '/pages/small/1.png'
            }
          ]
        }
      }
    ];

    this.setData({ historyRecords: mockData });
  },

  // 时间筛选变化
  bindTimeFilterChange(e) {
    this.setData({ timeFilterIndex: e.detail.value });
    // 实际项目中，这里应该根据筛选条件重新加载数据
    this.loadHistoryRecords();
  },

  // 疾病类型筛选变化
  bindDiseaseFilterChange(e) {
    this.setData({ diseaseFilterIndex: e.detail.value });
    // 实际项目中，这里应该根据筛选条件重新加载数据
    this.loadHistoryRecords();
  },

  // 查看记录详情
  viewRecordDetail(e) {
    const recordId = e.currentTarget.dataset.id;
    // 实际项目中，这里应该跳转到记录详情页面
    console.log('查看记录详情:', recordId);
  },

  // 加载更多数据
  onLoadMore() {
    // 实际项目中，这里应该调用后端API加载更多数据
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
    this.loadHistoryRecords();
    wx.stopPullDownRefresh();
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    this.onLoadMore();
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})
