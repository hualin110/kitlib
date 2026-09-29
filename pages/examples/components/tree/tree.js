// pages/examples/tree/tree.js
const items = {
  id: "1",
  type: "single",//or multiple
  defaultSelectValue: ["1"],
  label: "根元素",
  value: "1",
  children: [{
    id: "1",
    type: "multiple",//or multiple
    defaultSelectValue: [],
    label: "组别1",
    value: "1",
    children: [{
      id: "1",
      children: [{
        id: "1",
        children: [{
          id: "111",
          children: [],
          type: "single",//or multiple
          defaultSelectValue: [],
          label: "字111",
          value: "1",
        }, {
          id: "222",
          children: [],
          type: "single",//or multiple
          defaultSelectValue: [],
          label: "字222",
          value: "2",
        }],
        type: "multiple",//or multiple
        defaultSelectValue: [],
        label: "字1",
        value: "1",
      }, {
        id: "2",
        children: [],
        type: "multiple",//or multiple
        defaultSelectValue: [],
        label: "字2",
        value: "2",
      }],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段1",
      value: "1",
    }, {
      id: "2",
      children: [{
        id: "1",
        children: [],
        type: "single",//or multiple
        defaultSelectValue: [],
        label: "字1",
        value: "1",
      },],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段2",
      value: "2",
    }]
  },
  {
    id: "2",
    type: "single",//or multiple
    defaultSelectValue: [],
    label: "组别2",
    value: "2",
    children: [{
      id: "1",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段1",
      value: "1",
    }, {
      id: "2",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段2",
      value: "2",
    },{
      id: "3",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段3",
      value: "3",
    }]
  },{
    id: "2",
    type: "single",//or multiple
    defaultSelectValue: [],
    label: "组别2",
    value: "2",
    children: [{
      id: "1",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段1",
      value: "1",
    }, {
      id: "2",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段2",
      value: "2",
    },{
      id: "3",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段3",
      value: "3",
    }]
  },{
    id: "2",
    type: "single",//or multiple
    defaultSelectValue: [],
    label: "组别2",
    value: "2",
    children: [{
      id: "1",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段1",
      value: "1",
    }, {
      id: "2",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段2",
      value: "2",
    },{
      id: "3",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段3",
      value: "3",
    }]
  },{
    id: "2",
    type: "single",//or multiple
    defaultSelectValue: [],
    label: "组别2",
    value: "2",
    children: [{
      id: "1",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段1",
      value: "1",
    }, {
      id: "2",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段2",
      value: "2",
    },{
      id: "3",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段3",
      value: "3",
    }]
  },{
    id: "2",
    type: "single",//or multiple
    defaultSelectValue: [],
    label: "组别2",
    value: "2",
    children: [{
      id: "1",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段1",
      value: "1",
    }, {
      id: "2",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段2",
      value: "2",
    },{
      id: "3",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段3",
      value: "3",
    }]
  },{
    id: "2",
    type: "single",//or multiple
    defaultSelectValue: [],
    label: "组别2",
    value: "2",
    children: [{
      id: "1",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段1",
      value: "1",
    }, {
      id: "2",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段2",
      value: "2",
    },{
      id: "3",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段3",
      value: "3",
    }]
  },{
    id: "2",
    type: "single",//or multiple
    defaultSelectValue: [],
    label: "组别2",
    value: "2",
    children: [{
      id: "1",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段1",
      value: "1",
    }, {
      id: "2",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段2",
      value: "2",
    },{
      id: "3",
      children: [],
      type: "single",//or multiple
      defaultSelectValue: [],
      label: "字段3",
      value: "3",
    }]
  }]
}

Page({

  /**
   * 页面的初始数据
   */
  data: {
    treeData: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({ treeData: items })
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