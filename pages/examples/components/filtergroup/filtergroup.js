// pages/examples/filtergroup/filtergroup.js


Page({

  /**
   * 页面的初始数据
   */
  data: {
    list: [{ type: "new_special" ,custom:'true'},{ type: "label" ,custom:''},{ type: "szwc_special" ,custom:'true'},{ type: "wc_special" ,custom:'true'},{ type: "cm",custom:'true' },{ type: "cm_normal",custom:'true' }, { type: "wc_normal" ,custom:'true'}, { type: "cm-hk" ,custom:'true'}],
    otherInfo: [
      {
        custom: false,
        id: "Area",
        maxipt: "",
        minipt: "",
        multi: false,
        name: "面积",
        options: [
          { id: 0, label: "不限", value: "", selected: false },
          { id: 1, label: "50平以下", value: "0,50", selected: false },
          { id: 2, label: "50-80平", value: "50,80", selected: false },
          { id: 3, label: "80-100平", value: "80,100", selected: false },
          { id: 4, label: "100-120平", value: "100,120", selected: false },
          { id: 5, label: "120-144平", value: "120,144", selected: false },
          { id: 6, label: "144平以上", value: "144,9999", selected: false }
        ]
      },
    ],
    areaMin:"",
    areaMax:"",
    selecteValue:""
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
      areaMin: "",
      areaMax: "",
      otherInfo: this.data.otherInfo,
      selecteValue:""
    });
  },
  moreSureTap: function (e) {
    var areaMin = this.data.areaMin;
    var areaMax = this.data.areaMax;
    if (areaMin && areaMax){
      wx.showModal({
        title: '面积',
        content: areaMin + "-" + areaMax + "平",
      })
    } else if (this.data.selecteValue){
      wx.showModal({
        title: '面积',
        content: this.data.selecteValue + "平",
      })
    }
    this.moreResetTap();

  },
  areaMinChange:function(e){
    this.setData({
      areaMin:e.detail.value
    })
  },
  areaMaxChange:function(e){
    this.setData({
      areaMax: e.detail.value
    })
  },
  groupChange:function(e){
    var selectedOption = e.detail.selectedOption;
    console.log(selectedOption);
    // this.setData({
    //   selecteValue:selectedOption
    // })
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