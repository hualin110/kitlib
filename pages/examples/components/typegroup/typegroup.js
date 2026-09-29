// pages/examples/typegroup/typegroup.js

Page({

  /**
   * 页面的初始数据
   */
  data: {
    list: [{ type: "wc_normal" },{ type:"cm" },{ type:"cm_normal" },{ type:"hk" }],

    typeInfo: {
      ustom:false,
      id:"Room",
      multi: true,
      name:"户型",
        options:[
          { id: 0, label: "不限", value: "", selected: false },
          { id: 1, label: "一室", value: "1^1", selected: false },
          { id: 2, label: "两室", value: "2^2", selected: false },
          { id: 3, label: "三室", value: "3^3", selected: false },
          { id: 4, label: "四室", value: "4^4", selected: false },
          { id: 5, label: "五室", value: "5^5", selected: false },
          { id: 6, label: "五室及以上", value: "6^14", selected: false }
        ],
      selected: []
    }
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