// pages/examples/link-text/link-text.js
var {tag}=require('././../../../../utils/util.js');
Page({

  /**
   * 页面的初始数据
   */
  data: {
    data:{}
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    var privacyLink = `/pages/wshare/wshare?return_url=${encodeURIComponent('https://your-domain.example.com/agreement/privacy.html')}`;
    var permitLink = '';
    let data=tag `我已阅读${tag `${privacyLink}《隐私权政策》`}和${tag `${permitLink}《用户使用协议》`}。`;
    console.log("tagtag",typeof tag);
    // let data={}
    this.setData({
      data:data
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