// common/conditional-link/conditional-link.js
const requestTelephoneAuthorize = "requestTelephoneAuthorize";
const requestLogin = "requestLogin";
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    required: {
      type: String,
      value: 'requestTelephoneAuthorize',//login 登录，telephoneAuthorize 手机号授权
    },
    url: {
      type: String,
      value: ''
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

  /**
   * 组件的方法列表
   */
  methods: {
    loginComplete(e) {
      console.log("conditional-link:loginComplete", e);
      this.triggerEvent(e.type, e.detail, { bubbles: true })
    },
    loginFail(e) {
      console.log('conditional-link:loginFail', e);
      this.triggerEvent(e.type, e.detail, { bubbles: true })
    }
  }
})