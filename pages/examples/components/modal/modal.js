// pages/examples/modal/modal.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    title:'需要您的授权',
    showModal:false,
    showText:"",
    content: "为更好的为您服务及联络，请同意授权手机号131*******1展示给我，其他经纪人不会看到哦！",
    buttons: [{
      text: '不同意',
      type: 1
    }, {
      text: '同意',
      type: 2
    }],
    modalType: '',

    testTitle:'隐私权政策提示',
    testShowModal:false,
    testShowText:"",
    testContent: "",
    testButtons: [{
      text: '同意并继续',
      type: 2
    },{
      text: '不同意',
      type: 1
    }],
    testModalType: '',

    inputValue:'请输入'
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },
  bindSure(e){
    console.log(e.type);
    this.setData({
      showModal:false,
      showText:" 你点击了确定 "
    })
  },
  bindTitleSure(e){
    this.setData({
      showModal:false,
      showText:this.data.inputValue
    })
  },
  inputChange(e){
    let inputValue = e.detail.value || '';
    this.setData({
      inputValue
    })
  },
  bindCancel(e){
    this.setData({
      showModal: false,
      showText: " 你点击了取消 "
    })
  },
  showImgCode(e) {
    console.log('弹窗弹出')
  },
  resetImgCode(e) {
    this.setData({
      showModal: false,
      showText: " 你点击了取消 "
    })
  },
  selectType(e){
    let type = e.currentTarget.dataset.type || '';
    this.setData({
      modalType: type,
      showModal: true
    })
  },
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})