var config = require("././../../../../utils/config.js");
Page({
  /**
   * 页面的初始数据
   */
  data: {
    openid: 'ovWcN5NPBtanohI1TGlwcQq8Qomw',
    tempIds: ['Ntjw3FoULdifiwfOXBXxwHdpUUbECTP2Bmv1l094UYI', 'JZ8V9mjMbVZDc6xaiAh1BLWVuWd3TYXRh4vPcsxW2H8'],
    showModalBox:false,
    appName:config.appNo
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },
  showModalBox(){
    let t = this;
    t.setData({
      showModalBox:true
    })
  },
  loadSuccess() {

  },
  loadFail() {

  },
  loadComplete() {
    wx.showToast({
      title: '订阅成功',
    })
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