// pages/patient/register.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    genderArray: ['请选择', '男', '女','其他'],
    genderIndex: 0,
    pastDisease: '无',
    pastSurgery: '无',
    pastInjury: '无',
    pastTransfusion: '无',
    geneticHistory: '无',
    disabilities: ['1'], // 默认无残疾
    showDisabilityDetails: false, // 是否显示详细残疾选项
    formData: {
      name: '',
      gender: '',
      age: '',
      height: '',
      weight: '',
      contact: '',
      emergencyContact: '',
      emergencyPhone: '',
      address: '',
      diseaseName: '',
      diseaseDetail: '',
      diagnosisDate: '',
      pastDiseaseName: '',
      pastDiseaseDetail: '',
      surgeryName: '',
      surgeryDate: '',
      surgeryHospital: '',
      injuryName: '',
      injuryDate: '',
      injuryHospital: '',
      transfusionReason: '',
      transfusionDate: '',
      transfusionHospital: '',
      fatherHealth: '',
      motherHealth: '',
      siblingsHealth: '',
      childrenHealth: '',
      geneticHistoryDetail: '',
      disabilityDetail: ''
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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

  },

  // 表单输入事件处理
  bindNameInput(e) {
    this.setData({ 'formData.name': e.detail.value });
  },
  
  bindGenderChange(e) {
    this.setData({ 
      genderIndex: e.detail.value,
      'formData.gender': this.data.genderArray[e.detail.value]
    });
  },
  
  bindAgeInput(e) {
    this.setData({ 'formData.age': e.detail.value });
  },
  
  bindHeightInput(e) {
    this.setData({ 'formData.height': e.detail.value });
  },
  
  bindWeightInput(e) {
    this.setData({ 'formData.weight': e.detail.value });
  },
  
  bindContactInput(e) {
    this.setData({ 'formData.contact': e.detail.value });
  },
  
  bindEmergencyContactInput(e) {
    this.setData({ 'formData.emergencyContact': e.detail.value });
  },
  
  bindEmergencyPhoneInput(e) {
    this.setData({ 'formData.emergencyPhone': e.detail.value });
  },
  
  bindAddressInput(e) {
    this.setData({ 'formData.address': e.detail.value });
  },
  
  bindDiseaseNameInput(e) {
    this.setData({ 'formData.diseaseName': e.detail.value });
  },
  
  bindDiseaseDetailInput(e) {
    this.setData({ 'formData.diseaseDetail': e.detail.value });
  },
  
  bindDiagnosisDateInput(e) {
    this.setData({ 'formData.diagnosisDate': e.detail.value });
  },
  
  bindPastDiseaseChange(e) {
    this.setData({ pastDisease: e.detail.value });
  },
  
  bindPastDiseaseNameInput(e) {
    this.setData({ 'formData.pastDiseaseName': e.detail.value });
  },
  
  bindPastDiseaseDetailInput(e) {
    this.setData({ 'formData.pastDiseaseDetail': e.detail.value });
  },
  
  bindPastSurgeryChange(e) {
    this.setData({ pastSurgery: e.detail.value });
  },
  
  bindSurgeryNameInput(e) {
    this.setData({ 'formData.surgeryName': e.detail.value });
  },
  
  bindSurgeryDateInput(e) {
    this.setData({ 'formData.surgeryDate': e.detail.value });
  },
  
  bindSurgeryHospitalInput(e) {
    this.setData({ 'formData.surgeryHospital': e.detail.value });
  },
  
  bindPastInjuryChange(e) {
    this.setData({ pastInjury: e.detail.value });
  },
  
  bindInjuryNameInput(e) {
    this.setData({ 'formData.injuryName': e.detail.value });
  },
  
  bindInjuryDateInput(e) {
    this.setData({ 'formData.injuryDate': e.detail.value });
  },
  
  bindInjuryHospitalInput(e) {
    this.setData({ 'formData.injuryHospital': e.detail.value });
  },
  
  bindPastTransfusionChange(e) {
    this.setData({ pastTransfusion: e.detail.value });
  },
  
  bindTransfusionReasonInput(e) {
    this.setData({ 'formData.transfusionReason': e.detail.value });
  },
  
  bindTransfusionDateInput(e) {
    this.setData({ 'formData.transfusionDate': e.detail.value });
  },
  
  bindTransfusionHospitalInput(e) {
    this.setData({ 'formData.transfusionHospital': e.detail.value });
  },
  
  bindFatherHealthInput(e) {
    this.setData({ 'formData.fatherHealth': e.detail.value });
  },
  
  bindMotherHealthInput(e) {
    this.setData({ 'formData.motherHealth': e.detail.value });
  },
  
  bindSiblingsHealthInput(e) {
    this.setData({ 'formData.siblingsHealth': e.detail.value });
  },
  
  bindChildrenHealthInput(e) {
    this.setData({ 'formData.childrenHealth': e.detail.value });
  },
  
  bindGeneticHistoryChange(e) {
    this.setData({ geneticHistory: e.detail.value });
  },
  
  bindGeneticHistoryDetailInput(e) {
    this.setData({ 'formData.geneticHistoryDetail': e.detail.value });
  },
  
  bindDisabilityChange(e) {
    let selectedValues = e.detail.value;
    // 如果选择了"无残疾"，则取消选择其他所有选项
    if (selectedValues.includes('1')) {
      selectedValues = ['1'];
      this.setData({ showDisabilityDetails: false });
    } else if (selectedValues.includes('9')) {
      // 如果选择了"有残疾"，则显示详细选项
      this.setData({ showDisabilityDetails: true });
      // 清除"有残疾"选项，因为我们要显示具体的残疾类型
      selectedValues = selectedValues.filter(value => value !== '9');
    } else {
      // 如果选择了具体的残疾类型，则保持显示详细选项
      this.setData({ showDisabilityDetails: true });
    }
    this.setData({ disabilities: selectedValues });
  },
  
  bindDisabilityDetailInput(e) {
    this.setData({ 'formData.disabilityDetail': e.detail.value });
  },
  
  // 提交表单
  submitForm() {
    // 这里可以添加表单验证逻辑
    console.log('提交表单数据:', this.data.formData);
    console.log('残疾情况:', this.data.disabilities);
    
    // 模拟提交成功
    wx.showToast({
      title: '提交成功',
      icon: 'success',
      duration: 2000
    });
    
    // 弹出确认框
    wx.showModal({
      title: '确认',
      content: '是否立刻进行康复训练',
      success: (res) => {
        if (res.confirm) {
          // 点击确定，跳转到训练与上传界面（tab页面）
          wx.switchTab({
            url: '/pages/load/load'
          });
        } else if (res.cancel) {
          // 点击取消，关闭确认框
          console.log('用户取消');
        }
      }
    });
  }
})