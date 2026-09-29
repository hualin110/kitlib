// pages/examples/multifiltergroup/multifiltergroup.js

var selectedOption = [];

Page({

  /**
   * 页面的初始数据
   */
  data: {
    list: [{ type: "label" },{ type: "szwc_special" },{ type: "wc_special" },{ type: "cm" }, { type: "wc_normal" },{ type: "cm_normal" },{ type: "cm-hk" }],
    otherInfo: [
      {
        custom: false,
        id: "Direction",
        multi: true,
        name: "朝向",
        options: [
          { id: 0, label: "不限", value: "", selected: false },
          { id: 1, label: "南北通透", value: "南北", selected: false },
          { id: 2, label: "东西", value: "东西", selected: false },
          { id: 3, label: "朝东", value: "东", selected: false },
          { id: 4, label: "朝南", value: "南", selected: false },
          { id: 5, label: "朝西", value: "西", selected: false },
          { id: 6, label: "朝北", value: "北", selected: false },
          { id: 7, label: "东南", value: "东南", selected: false },
          { id: 8, label: "东北", value: "东北", selected: false },
          { id: 9, label: "西南", value: "西南", selected: false },
          { id: 10, label: "西北", value: "西北", selected: false }
        ],
        selected:[],
      }
    ],
    selecteValue: ""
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
  moreResetTap: function (e) {
    this.setData({
      otherInfo: this.data.otherInfo
    });
  },
  moreSureTap: function (e) {
    if(this.data.selecteValue){
      wx.showModal({
        title: '筛选',
        content: this.data.selecteValue,
      })
      this.moreResetTap();
      this.setData({
        selecteValue: ''
      });
      selectedOption=[];
    }
  },
  groupChange: function (e) {
    selectedOption.push(e.detail.selectedOption[0]);
    var selecteValue = selectedOption.join("-");
    this.setData({
      selecteValue: selecteValue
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
    selectedOption=[];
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