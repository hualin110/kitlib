// pages/examples/radiobutton/radiobutton.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isZanSelected: false,
    isScSelected: false,
    isSelected: false,
    isGzSelected:false,
    isAgSelected:true,
    isAg1Selected:true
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

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },
  clickRadiotn() {
    var isSelected = this.data.isSelected;
    this.setData({
      isSelected: !isSelected
    })
  },
  clickZanRadiotn() {
    var isZanSelected = this.data.isZanSelected;
    this.setData({
      isZanSelected: !isZanSelected
    })
  },
  clickScRadiotn() {
    var isScSelected = this.data.isScSelected;
    this.setData({
      isScSelected: !isScSelected
    })
  },
  clickAgRadiotn() {
    var isAgSelected = this.data.isAgSelected;
    this.setData({
      isAgSelected: !isAgSelected
    })
  },
  clickAg1Radiotn() {
    var isAg1Selected = this.data.isAg1Selected;
    this.setData({
      isAg1Selected: !isAg1Selected
    })
  },
  clickGzRadiotn() {
    var isGzSelected = this.data.isGzSelected;
    this.setData({
      isGzSelected: !isGzSelected
    })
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