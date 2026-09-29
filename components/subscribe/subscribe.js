// component/subscribe/subscribe.js
var isPermission = true;
var globals = require('./../../models/globals.js')
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    templateIds: {
      type: "Array",
      value: []
    },
    type: {
      type: "String",
      value: ""
    },   
    TagTitle: {
      type:"String",
      value:""
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    isPermission: isPermission,
    isShowModal: false,
    openid: '',
  },
  attached: function () {
    let t = this;
    globals.getOpenId().then(openIdInfo => {
      let openid = '';
      if (openIdInfo && openIdInfo.openid != '') {
        openid = openIdInfo.openid
      }
      t.setData({
        openid: openid,
      })
    });
    if (t.data.type == 'modalBox') {
      wx.getSetting({
        withSubscriptions: true,
        success(res) {
          let result = res.subscriptionsSetting || '';
          let mainSwitch = result && !result.itemSettings ? true : false;
          if (result) {
            if (mainSwitch) {
              t.setData({
                isShowModal: true
              })
            }
          } else {
            t.setData({
              isShowModal: true
            })
          }
        }
      })
      t.setData({
        isPermission
      })
    }
  },
  /**
   * 组件的方法列表
   */
  methods: {
    show: function () {
      let t = this;
      wx.showModal({
        title: '提示',
        content: '允许订阅此消息',
        success(res) {
          if (res.confirm) {
            wx.openSetting({
              complete() {
                console.log('打开成功')
              }
            })
          }
        }
      })
    },
    // 弹出窗提示操作
    sureToast() {
      let t = this;
      isPermission = false;
      t.setData({
        isShowModal: false,
        isPermission
      })
    },
    closeToast() {
      let t = this;
      isPermission = false;
      t.setData({
        isShowModal: false,
        isPermission
      })
    },
    stopPageScroll() {
      return true;
    },
    bindToast() {},
    loadSuccess() {
      wx.showToast({
        title: '订阅成功',
      })
      this.triggerEvent('success', {}, {});
    },
    loadFail() {
      wx.showToast({
        title: '订阅失败',
      })
      this.triggerEvent('fail', {}, {});
    },
    bindCompleteAuth() {
      this.triggerEvent('complete', {}, {});
    }

  }
})