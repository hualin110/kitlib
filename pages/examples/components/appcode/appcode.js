// pages/examples/appcode/appcode.js

const appcodes=[
  {
    logo: "",
    title: "打开示例App",
    desc: "示例描述文案",
    btnTxt: "立即打开",
    url: "https://your-domain.example.com/your-landing.html?param1=xxx",
    path: String,
  },
  {
    logo: "",
    title: "分享微信朋友圈",
    desc: "示例描述文案",
    btnTxt: "去分享",
    url: "https://your-domain.example.com/your-landing.html?param1=xxx",
    path: String,
  }
]
Page({

  /**
   * 页面的初始数据
   */
  data: {
    appcodes: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      appcodes:appcodes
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