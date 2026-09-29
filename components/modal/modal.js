// components/modal/modal.js
var {
  ModalEvent
} = require('./../../utils/event.js');
Component({
  /**
   * 组件的属性列表
   */
  externalClasses: ['ext-wrapper'],
  options: {
    multipleSlots: true // 在组件定义时的选项中启用多slot支持
  },
  properties: {
    buttons: {
      type: 'Array',
      value: [{
        text: '取消',
        type: 1,
        custom:false
      }, {
        text: '确定',
        type: 2,
        custom:false
      }],
      observer: function (oldValue, newValue) { }
    },
    title: {
      type: 'String',
      value: '',
      observer: function (oldValue, newValue) { }
    },
    content: {
      type: 'String',
      value: '',
      observer: function (oldValue, newValue) { }
    },
    mask: {
      type: 'Boolean',
      value: true,
      observer: function (oldValue, newValue) { }
    },
    maskClickClose: {
      type: 'Boolean',
      value: true,
      observer: function (oldValue, newValue) { }
    },
    //type: authPhone授权手机号弹窗所传字段
    type: {
      type: 'String',
      value: '',
      observer: function (oldValue, newValue) { }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {

  },
  attached: function () {
    console.log("attached", this.data.type);
    let myDetail = {};
    let myOptions = {};
    this.triggerEvent(ModalEvent.MODAL_ATTACHED, myDetail, myOptions);
  },
  /**
   * 组件的方法列表
   */
  methods: {
    sureHandler: function (e) {
      let myDetail = {};
      let myOptions = {};
      this.triggerEvent(ModalEvent.MODAL_SURE, myDetail, myOptions);
    },
    cancelHandler: function (e) {
      let myDetail = {};
      let myOptions = {};
      this.triggerEvent(ModalEvent.MODAL_CANCEL, myDetail, myOptions);
    },
    maskClickHandler: function (e) {
      if (this.data.maskClickClose) {
        let myDetail = {};
        let myOptions = {};
        this.triggerEvent(ModalEvent.MODAL_CLOSE, myDetail, myOptions);
      }
    },
    closeHandler: function (e) {
      let myDetail = {};
      let myOptions = {};
      this.triggerEvent(ModalEvent.MODAL_CLOSE, myDetail, myOptions);
    },
    stopPageScroll() {
      return true;
    },
    bindToast: function () { },
  }
})