// pages/examples/common/zone-tree/zone-tree.js
const FORM_BTN_CANCEL = 1;
const FORM_BTN_SURE = 2;
const FORM_BTN_RESET = 3;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    fieldId: ["Region", "Subway"],
    category: "wc_normal",
    source: 'ershoufang',
    query: {
      // filter:'e3h2h3m5',
      regionid: '223',
      region: '海珠区',
      // scopeid:'223041|223042|223043',
      // scope:'滨江西|滨江中|昌岗路'
    },
    buttons: [{
      text: '确定',
      type: FORM_BTN_SURE
    }, {
      text: '重置',
      type: FORM_BTN_RESET
    }]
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

  }
})