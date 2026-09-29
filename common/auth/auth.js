const globals = require('../../models/globals.js');
let user = require('./../../models/user.js');
const AUTH_STATUS_NON = 0;
const AUTH_STATUS_AGREE = 1;
const AUTH_STATUS_DENY = 2;
let authorized = AUTH_STATUS_NON;
Component({
  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    authorized: AUTH_STATUS_NON,
    ready: false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    getUserProfile: function (e) {
      let eDetails = {},
        eOptions = {};
      wx.getUserProfile({
        lang: 'zh_CN',
        desc: '用户个人信息将用于头像昵称展示',
        success: (res) => {
          if (res) {
            user.saveWxUserProfile(res.userInfo);
            authorized = AUTH_STATUS_AGREE;
            globals.refreshOpendId();
            this.setData({
              authorized: authorized
            });
            this.triggerEvent('success', Object.assign(eDetails, {
              reason: 'agree'
            }), eOptions);
          }
        },
        fail: (err) => {
          console.log("getUserInfo:deny", e);
          authorized = AUTH_STATUS_DENY;
          this.setData({
            authorized: authorized
          });
          this.triggerEvent('fail', Object.assign(eDetails, {
            reason: 'deny'
          }), eOptions);
        }
      });
    },
    checkAgreed: function () {
      if (wx.getUserProfile) {
        return user.getWxUserProfile();
      } else {
        return this.getUserInfo();
      }
    },
    getUserInfo: function () {
      return new Promise((resolve, reject) => {
        wx.getUserInfo({
          lang: 'zh_CN',
          success: function (res) {
            if (res && res.userInfo) {
              return resolve(res.userInfo);
            }
          },
          fail: function () {
            return resolve();
          }
        })
      });
    },
    close: function (e) {
      console.log("getUserInfo:fail", e);
      let eDetails = {},
        eOptions = {};
      this.triggerEvent('fail', Object.assign(eDetails, {
        reason: 'cancel'
      }), eOptions);
      authorized = AUTH_STATUS_DENY;
      this.setData({
        authorized: authorized
      });
    }
  },
  attached: function () {
    authorized=AUTH_STATUS_AGREE;//头像昵称授权功能下线
    if (authorized == AUTH_STATUS_NON) {
      this.checkAgreed().then((userInfo) => {
        if (userInfo) {
          authorized = AUTH_STATUS_AGREE;
          this.setData({
            authorized: authorized,
            ready: true
          });
        } else {
          this.setData({
            ready: true
          });
        }
      });
    } else {
      this.setData({
        authorized: authorized,
        ready: true
      });
    }
  },
  ready: function () {}
})