// common/login-link/login-link.js
const user = require("./../../models/user");
const LOGIN_MODE_AUTHORIZE = "authorize";
const LOGIN_MODE_LOGINPAGE = "loginpage";

Component({

  /**
   * 组件的属性列表
   */
  properties: {
    url: {
      type: String,
      value: ''
    },
    mode: {
      type: String,
      value: LOGIN_MODE_AUTHORIZE
    },
    logined: {
      type: Boolean,
      value: false
    },
    dataTitle: {
      type: String,
      value: ''
    },
    dataIndex: {
      type: String,
      value: ''
    }
  },
  options: {
    virtualHost: true
  },
  /**
   * 组件的初始数据
   */
  data: {

  },
  lifetimes: {
    attached() {
      this.checkLogined();
    }
  },
  pageLifetimes: {
    show() {
      this.checkLogined();
    }
  },
  /**
   * 组件的方法列表
   */
  methods: {
    loginComplete(e) {
      console.log("login-link:loginComplete", e);
      let { url } = this.data;
      if (url) {
        wx.navigateTo({
          url: url,
        })
      }
      this.setData({
        logined: true
      })
      this.triggerEvent(e.type, e.detail, { bubbles: true })
    },
    loginFail(e) {
      console.log('login-link:loginFail', e);
      this.triggerEvent(e.type, e.detail, { bubbles: true })
    },
    checkLogined() {
      let userInfo = user.getUserInfo();
      if (userInfo) {
        this.setData({
          logined: true
        })
      } else {
        this.setData({
          logined: false
        });
      }
    }
  }
})