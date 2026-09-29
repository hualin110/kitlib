// common/login/login.js
const LOGIN_TYPE_AUTH = 0;
const LOGIN_TYPE_QUICK = 1;

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    loginType: {
      type: Number,
      value: 0,
      observer: function () { }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    loginType: LOGIN_TYPE_AUTH,
    agreed: false,
    ready: true
  },

  /**
   * 组件的方法列表
   */
  methods: {
    loginComplete: function (e) {
      console.log("login:loginComplete", e);
      this.triggerEvent(e.type, e.detail, {})
    },
    loginFail: function (e) {
      console.log('loginFail');
      // this.setData({
      //   loginType: LOGIN_TYPE_QUICK
      // });
      this.triggerEvent(e.type, e.detail, {})
    },
    loginCancel: function (e) {
      console.log('loginCancel');
      this.setData({
        loginType: LOGIN_TYPE_AUTH
      });
      this.triggerEvent(e.type, e.detail, {})
    },
    agreePrivacy: function (e) {
      console.log("agreePrivacy", e);
      this.setData({
        agreed: !this.data.agreed
      });
    },
    preventAgree: function () { },
    onLoginTap: function (e) {
      console.log("onLoginTap", e);
      let { type } = e.currentTarget.dataset;
      let { agreed } = this.data;
      if (!agreed) {
        wx.showToast({
          title: '请先勾选协议',
          icon: 'none'
        });
        return;
      }
      switch (type) {
        case LOGIN_TYPE_AUTH:
          break;
        case LOGIN_TYPE_QUICK:
          this.setData({
            loginType: LOGIN_TYPE_QUICK
          });
          break;
      }
    }
  },
  attached: function () {
    console.log("attached:");
    this.setData({
      // 开源版：协议/隐私政策 URL 由使用方提供，这里给出占位符
      agreementUrl: "https://your-domain.example.com/agreement/index.html",
      privacyUrl: "https://your-domain.example.com/agreement/privacy.html"
    });
  }
})