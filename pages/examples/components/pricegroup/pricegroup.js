// pages/examples/pricegroup/pricegroup.js

Page({

  /**
   * 页面的初始数据
   */
  data: {
    list: [{ type: "cm" },{ type: "cm_normal"}, { type: "wc_normal" },{ type: "cm-hk" }],
    priceInfo:{
        custom:true,
        defaultValue:"",
        id:"Sell",
        maxipt: "",
        minipt:"",
        multi:false,
        name:"总价",
        options:[
          { id: 0, label: "不限", value: "", selected: true },
          { id: 1, label: "100万以下", value: "0,1000000", selected: false },
          { id: 2, label: "100-150万", value: "1000000,1500000", selected: false },
          { id: 3, label: "150-200万", value: "1500000,2000000", selected: false },
          { id: 4, label: "200-300万", value: "2000000,3000000", selected: false },
          { id: 5, label: "300-500万", value: "3000000,5000000", selected: false },
          { id: 6, label: "500万以上", value: "5000000,99990000", selected: false }
        ],
        selected:""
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
  groupChange(e){
    console.log(e);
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