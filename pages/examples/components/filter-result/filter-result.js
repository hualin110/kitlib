// pages/examples/filter-result/filter-result.js
const { AREA_SELECT,
  PRICE_SELECT,
  RENT_SELECT,
  TYPE_SELECT,
  MORE_SELECT,
  ORDER_SELECT,
  EXPERT_SELECT,
} = require('././../../../../utils/consts');
const filterResult = [{
  id: AREA_SELECT,
  label: '区域',
  defaultLabel: '区域',
  value: '',
  type: '',
  selected: true
}, {
  id: PRICE_SELECT,
  label: '总价',
  defaultLabel: '总价',
  value: '',
  type: '',
  selected: false
}, {
  id: TYPE_SELECT,
  label: '户型',
  defaultLabel: '户型',
  value: '',
  type: '',
  selected: false
}, {
  id: MORE_SELECT,
  label: '更多',
  defaultLabel: '更多',
  value: '990000',
  type: '',
  selected: false
}, {
  id: ORDER_SELECT,
  label: '排序',
  defaultLabel: '排序',
  value: '',
  type: '',
  selected: false
}, {
  id: ORDER_SELECT,
  label: '排序',
  defaultLabel: '排序',
  value: '',
  type: '',
  selected: false
}];
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      filterConfig:filterResult
    })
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