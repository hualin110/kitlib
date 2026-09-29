// components/applink/applink.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    mId: {
      type: String,
      value: '',
      observer: function(oldVal, newVal) {

      }
    },
    citycode: {
      type: String,
      value: '',
      observer: function(oldVal, newVal) {

      }
    },
    target: {
      type: null,
      value: {},
      observer: function(oldVal, newVal) {

      }
    }
  },
  externalClasses: ['btnstyle'],
  /**
   * 组件的初始数据
   */
  data: {
    appParameter: '',
    title: "",
    index:0
  },

  /**
   * 组件的方法列表
   */
  methods: {
    errorHandler: function(e) {
      var myEventDetail = {
        errorMsg: e.detail.errMsg
      } // detail对象，提供给事件监听函数
      var myEventOption = {} // 触发事件的选项
      this.triggerEvent('error', myEventDetail, myEventOption);
    },
    gotoApp:function(e){

    }
  },
  ready: function() {
    let {
      mId,
      citycode,
      target
    } = this.data;
    let {
      title,
      index
    } = this.dataset;
    console.log('ready:', mId, citycode, target, title, index);
    let params = {
      type: mId,
      cityCode: citycode,
      target: target
    };
    this.setData({
      appParameter: JSON.stringify(params),
      title: title,
      index: index
    });
  }
})