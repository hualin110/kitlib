// pages/common/common.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    list: [
      {
        id: '1',
        name: '筛选',
        open: true,
        pages: ['filter', 'filter-panel', 'zone-tree']
      },
      {
        id: '2',
        name: '导航',
        open: true,
        pages: ['conditional-link', 'login-link']
      },
      {
        id: '3',
        name: '推送',
        open: true,
        pages: ['formreport', 'telpush']
      },
      {
        id: '4',
        name: '授权',
        open: true,
        pages: ['wxlogin','auth','verilogin','login']
      },
      {
        id: '5',
        name: '其他',
        open: true,
        pages: ['sharemenu','qrcode']
      }
    ],
    folded: ""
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