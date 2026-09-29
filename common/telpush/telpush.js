// common/telpush/telpush.js
var {
  ModalEvent
} = require('./../../utils/event.js');
var user = require("./../../models/user.js");
var common = require("./../../models/common.js");
var api = require("./../../utils/api.js");
var config = require("./../../utils/config.js");
var {
  mask
} = require("./../../utils/util.js");
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    staffNo: {
      type: String,
      value: '',
      observer: function(oldValue, newValue) {}
    },
    citycode: {
      type: String,
      value: '',
      observer: function(oldValue, newValue) {}
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    visible: false,
    mobile: '',
    isStaff:false
  },
  options: {
    styleIsolation: 'isolated'
  },
  /**
   * 组件的方法列表
   */
  methods: {
    getPhoneNumber: function(e) {
      let {
        iv,
        encryptedData
      } = e.detail;
      let {
        citycode,
        staffNo
      } = this.data;
      let t = this;
      // 原日志会输出加密数据与完整事件对象，存在敏感泄露
      console.log("getPhoneNumber triggered, ivLen=", iv && iv.length, "encryptedDataLen=", encryptedData && encryptedData.length);
      if (iv && encryptedData) {
        t.getToken().then((wxLoginToken) => {
          let params = {
            encryptedData: encryptedData,
            iv: iv,
            UserToken: wxLoginToken,
            CityCode: config.nowCityCode
          };
          api.phoneNumberLogin({
            params,
            citycode: config.nowCityCode
          }).then((res) => {
            // 响应含手机号/token，仅打印业务结果码与脱敏结果
            console.log("phoneNumberLogin resultNo=", res && res.data && res.data.ResultNo, "maskedResult=", mask(res && res.data && res.data.Result));
            if (res && res.data && res.data.ResultNo === 0 && res.data.Result) {
              let telephone = res.data.Result.Phone;
              // 原 pushMessage(citycode, staffNo, telephone) 依赖内部业务（推送通知给经纪人），
              // 开源版由消费方自行处理；登录成功事件通过 success 事件抛出
              t.triggerEvent('success', { telephone }, {});
            }
          });
        });
      }
      let myDetail = {};
      let myOptions = {};
      this.triggerEvent(ModalEvent.MODAL_SURE, myDetail, myOptions);
      this.setData({
        visible: false
      });
    },
    login: function () {
      return new Promise(function (resolve, rejected) {
        wx.login({
          timeout: function () { },
          success: function (res) {
            if (res.code) {
              resolve(res.code);
            }
          },
          fail: function () { }
        });
      });
    },
    getToken: function () {
      return common.getToken().then((wxLoginToken) => {
        if (!wxLoginToken) {
          console.warn('telpush: 无可用登录 token，推送流程终止');
        }
        return wxLoginToken;
      });
    },
    onTap: function (e) {
      let {isStaff}=this.data;
      if (!isStaff){
        this.setData({
          visible: true
        });
      }else{
        let myDetail = {};
        let myOptions = {};
        this.triggerEvent(ModalEvent.MODAL_CANCEL, myDetail, myOptions);
        this.setData({
          visible: false
        });
      }
    },
    sureHandler: function(e) {
      let {
        citycode,
        staffNo
      } = this.data;
      let myDetail = {};
      let myOptions = {};
      this.triggerEvent(ModalEvent.MODAL_SURE, myDetail, myOptions);
      // 原 pushMessage(citycode, staffNo) 依赖内部业务（推送通知给经纪人），开源版移除
      this.setData({
        visible: false
      });
    },
    cancelHandler: function(e) {
      let myDetail = {};
      let myOptions = {};
      this.triggerEvent(ModalEvent.MODAL_CANCEL, myDetail, myOptions);
      this.setData({
        visible: false
      });
    }
  },
  attached: function() {
    let userInfo = user.getUserInfo();
    // 原日志会输出含 phone/userToken 的完整用户对象，仅打印脱敏结果
    console.log("attached: userInfo ready=", !!userInfo, "masked=", mask(userInfo));
    if (userInfo && userInfo.phone) {
      let mobile = userInfo.phone.replace(/(\d{3})\d{7}(\d{1})/, '$1*******$2')
      this.setData({
        mobile: mobile,
        isStaff: userInfo.isStaff
      });
      // 原日志会重复打印已脱敏的 mobile，属于冗余日志，移除
    }
    common.getToken();
  }
})