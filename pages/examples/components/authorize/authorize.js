// pages/examples/authorize/authorize.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showText: '',

  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },
  success(e) {
    console.log('授权成功')
    this.setData({
      showText: '授权成功'
    })
  },
  bindfail(e) {
    console.log('授权失败')
    this.setData({
      showText: '授权失败'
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