var {
  ModalEvent
} = require('./../utils/event.js');
module.exports = Behavior({
  properties: {
    buttons: {
      type: 'Array',
      value: [{
        text: '取消',
        type: 1
      }, {
        text: '确定',
        type: 2
      }, {
        text: '重置',
        type: 3
      }],
      observer: function (oldValue, newValue) { }
    },
    title: {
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
    }
  },
  attached: function () {
    console.log("attached");
    let myDetail = {};
    let myOptions = {};
    this.triggerEvent(ModalEvent.MODAL_ATTACHED, myDetail, myOptions);
  },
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
      console.log("maskClickHandler", this.data.maskClickClose);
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
    resetHandler:function(e) {
      console.log("resetHandler");
      let myDetail = {};
      let myOptions = {};
      this.triggerEvent(ModalEvent.MODAL_RESET, myDetail, myOptions);
    }
  }
});