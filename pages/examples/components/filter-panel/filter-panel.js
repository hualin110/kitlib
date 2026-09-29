// pages/examples/common/filter-panel/filter-panel.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    priceInfo: {
      custom: false,
      defaultValue: "",
      id: "Sell",
      maxipt: "",
      minipt: "",
      multi: false,
      name: "总价",
      selected: [],
      options: [
        { id: 0, label: "不限", value: "", selected: true },
        { id: 1, label: "100万以下", value: "0,1000000", selected: false },
        { id: 2, label: "100-150万", value: "1000000,1500000", selected: false },
        { id: 3, label: "150-200万", value: "1500000,2000000", selected: false },
        { id: 4, label: "200-300万", value: "2000000,3000000", selected: false },
        { id: 5, label: "300-500万", value: "3000000,5000000", selected: false },
        { id: 6, label: "500万以上", value: "5000000,99990000", selected: false }
      ],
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
  groupChange(e){

  }
})