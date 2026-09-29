// pages/examples/ordergroup/ordergroup.js

Page({

  /**
   * 页面的初始数据
   */
  data: {
    list: [{ type: "cm" }, { type: "cm_normal" }, { type: "wc_normal" },{ type: "hk" }],
    orderInfo: {
      category:"",
      custom: false,
      defaultValue: "",
      id: "SellOrderby",
      multi: false,
      name: "排序",
      options: [
        { id: 0, label: "默认", value: "", selected: true },
        { id: 7, label: "最新", value: "UpdateDateTimeDesc", selected: false },
        { id: 1, label: "总价从低到高", value: "SalePrice", selected: false, icon: "icon-youdidaogao-xiaochengxu",selectIcon:"icon-youdidaogao-xiaochengxu" },
        { id: 2, label: "总价从高到低", value: "SalePriceDesc", selected: false, icon: "icon-yougaodaodi-xiaochengxu",
        selectIcon:"icon-yougaodaodi-xiaochengxu" },
        { id: 5, label: "单价从低到高", value: "UnitSalePrice", selected: false, icon: "icon-youdidaogao-xiaochengxu",selectIcon:"icon-youdidaogao-xiaochengxu" },
        { id: 6, label: "单价从高到低", value: "UnitSalePriceDesc", selected: false, icon: "icon-yougaodaodi-xiaochengxu",selectIcon:"icon-yougaodaodi-xiaochengxu" },
        { id: 3, label: "面积从小到大", value: "Garea", selected: false, icon: "icon-youdidaogao-xiaochengxu",selectIcon:"icon-youdidaogao-xiaochengxu" },
        { id: 4, label: "面积从大到小", value: "GareaDesc", selected: false, icon: "icon-yougaodaodi-xiaochengxu",selectIcon:"icon-yougaodaodi-xiaochengxu" },
        { id: 8, label: "距离从近到远", value: "2", selected: false, icon: "icon-youdidaogao-xiaochengxu",selectIcon:"icon-youdidaogao-xiaochengxu" }
      ]
    },
    specialOrderInfo: {
      category:"wc_special",
      custom: false,
      defaultValue: "",
      id: "SellOrderby",
      multi: false,
      name: "排序",
      options: [
        { id: 0, label: "默认", value: "", selected: true },
        { id: 7, label: "最新", value: "UpdateDateTimeDesc", selected: false },
        { id: 1, label: "总价从低到高", value: "SalePrice", selected: false },
        { id: 2, label: "总价从高到低", value: "SalePriceDesc", selected: false},
        { id: 5, label: "单价从低到高", value: "UnitSalePrice", selected: false},
        { id: 6, label: "单价从高到低", value: "UnitSalePriceDesc", selected: false},
        { id: 3, label: "面积从小到大", value: "Garea", selected: false},
        { id: 4, label: "面积从大到小", value: "GareaDesc", selected: false},
        { id: 8, label: "距离从近到远", value: "2", selected: false}
      ]
    },
    szSpecialOrderInfo: {
      category:"szwc_special",
      custom: false,
      defaultValue: "",
      id: "SellOrderby",
      multi: false,
      name: "排序",
      options: [
        { id: 0, label: "默认", value: "", selected: true ,selectIcon:'icon-gouxuan' },
        { id: 7, label: "最新", value: "UpdateDateTimeDesc", selected: false,selectIcon:'icon-gouxuan' },
        { id: 1, label: "总价从低到高", value: "SalePrice", selected: false,selectIcon:'icon-gouxuan'},
        { id: 2, label: "总价从高到低", value: "SalePriceDesc", selected: false,selectIcon:'icon-gouxuan'},
        { id: 5, label: "单价从低到高", value: "UnitSalePrice", selected: false,selectIcon:'icon-gouxuan'},
        { id: 6, label: "单价从高到低", value: "UnitSalePriceDesc", selected: false,selectIcon:'icon-gouxuan'},
        { id: 3, label: "面积从小到大", value: "Garea", selected: false,selectIcon:'icon-gouxuan'},
        { id: 4, label: "面积从大到小", value: "GareaDesc", selected: false,selectIcon:'icon-gouxuan'},
        { id: 8, label: "距离从近到远", value: "2", selected: false,selectIcon:'icon-gouxuan'}
      ]
    },
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },


  groupChange(e) {
    console.log("groupChange", e)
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