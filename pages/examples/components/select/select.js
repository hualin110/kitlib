Page({

  /**
   * 页面的初始数据
   */
  data: {
    testSelect: {
      options: [{
        id: 1,
        label: '二手房',
        value: '1',
        selected: false,
      }, 
      {
        id: 2,
        label: '新房',
        value: '2',
        selected: false,
      },
      {
        id: 3,
        label: '租房',
        value: '3',
        selected: false,
      }]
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
  tabChange: function (e) {
    console.log("tabChange:", e.detail.selectedOption);
    let selectValue = e.detail.selectedOption;
    let selectData = this.data.testSelect.options;
    let tipText = "";
    for (var i = 0; i <selectData.length;i++){
      if (selectData[i].value == selectValue){
        tipText = selectData[i].label;
      }
    }
    wx.showModal({
      title: '选择',
      content: '你选择了' + tipText,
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