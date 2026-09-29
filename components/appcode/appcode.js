// components/appcode/appcode.js
var concatParams = require("./../../utils/util.js").concatParams;
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    logo: String,
    title:String,
    desc: String,
    btnTxt:String,
    url: String,
    path: String,
    openType: {
      type: String,
      value: 'navigate',
      observer: function () {

      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    show: true,
    navigateUrl: ''
  },

  /**
   * 组件的方法列表
   */
  methods: {
    hide: function (e) {
      this.setData({
        show: false
      });
    }
  },
  attached: function () {
    let {
      url,
      path
    } = this.data;
    if (path) {
      this.setData({
        navigateUrl: url,
      });
    } else if (url) {
      this.setData({
        navigateUrl: concatParams("/pages/wshare/wshare", {
          return_url: encodeURIComponent(url)
        })
      });
    }
  }
})