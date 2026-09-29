// common/verilogin/verilogin.js
const api = require('./../../utils/api.js');
var config = require('./../../utils/config.js');
var {
  guid,
  formatTime,
  mask
} = require('./../../utils/util.js');
var user = require('./../../models/user.js');
var globals = require('./../../models/globals.js');
var city = require('./../../utils/city.js');

let time;
const RESULT_NO = 0;
const LOGIN_TYPE_AUTH = 0;
const LOGIN_TYPE_QUICK = 1;

let guidKey;
let back = 1;
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    loginType: {
      type: Number,
      value: 0,
      observer: function () {}
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    phone: '',
    // loginType: LOGIN_TYPE_AUTH,
    text: '获取验证码',
    clickable: false,
    verificationCode: '',
    showImageCode: false,
    imageCode: '',
    iptImgCode: '',
    ready: false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    backToLogin() {
      this.setData({
        loginType: LOGIN_TYPE_AUTH,
        phone: '',
        text: '获取验证码',
        clickable: false,
        verificationCode: ''
      });
      if (time) {
        clearInterval(time);
        time = null;
      }
      this.triggerEvent('cancel', {}, {})
    },
    bindInput(e) {
      let value = e.detail.value;
      let verificationCode = this.data.verificationCode;
      if (value && verificationCode) {
        this.setData({
          phone: value,
          clickable: true
        });
      } else {
        this.setData({
          phone: value,
          clickable: false
        });
      }
    },
    bindPasswordInput(e) {
      let value = e.detail.value;
      let phone = this.data.phone;
      if (value && phone) {
        this.setData({
          verificationCode: value,
          clickable: true
        });
      } else {
        this.setData({
          verificationCode: value,
          clickable: false
        });
      }
    },
    quickLogin() {
      let {
        clickable,
        phone,
        verificationCode
      } = this.data;
      let reg = /^1([3,8][0-9]|4[5,7,9]|5[0-3,5-9]|6[5,6,7]|7[0,1,2,3,5,6,7,8]|9[1,5,8,9])[0-9]{8}$/;
      console.log('手机格式', reg.test(phone));
      if (!clickable) {
        return;
      }
      if (!reg.test(phone)) {
        wx.showToast({
          title: '手机号码不正确',
        });
        return;
      }
      wx.showLoading({
        title: '登录中...',
        mask: true
      });
      let citycode = config.nowCityCode;
      let {
        appNo,
      } = config;
      let telephone = this.data.phone;
      globals.getWxOpenId().then((wxUserInfo) => {
        let params = {
          AppNo: appNo,
          Phone: telephone,
          VerificationCode: verificationCode,
          CityCode: citycode,
          DeviceID: wxUserInfo && wxUserInfo.openid ? wxUserInfo.openid : ''
        };
        console.log('quickLogin:params', mask(params));
        api.quickLogin(params).then((res) => {
          // 响应含 phone/userToken，仅打印业务结果码与脱敏结果
          console.log('quickLogin resultNo=', res && res.data && res.data.ResultNo, 'maskedResult=', mask(res && res.data && res.data.Result));
          if (res && res.data && res.data.ResultNo === 0 && res.data.Result) {
            let userInfo = {
              userId: res.data.Result.UserId,
              phone: res.data.Result.Phone,
              nickName: res.data.Result.NickName,
              userToken: res.data.Result.UserToken,
              avatar: res.data.Result.UserPhotoUrl,
              isStaff:!!res.data.Result.StaffNo,
              staffNo:res.data.Result.StaffNo,
              staffCityCode:res.data.Result.StaffCityCode
            };
            sensors.originalSensors().login(userInfo.phone);
            user.setUserInfo(userInfo);
            user.saveUserInfo(userInfo);
            this.triggerEvent('success', {}, {});
            wx.hideLoading();
          } else {
            wx.hideLoading();
            wx.showToast({
              title: '登录失败'
            });
          }
        });
      });
    },
    showImgCode: function (e) {
      guidKey = guid();
      this.setData({
        imageCode: ''
      });
      api.getImageCode({
        key: guidKey
      }).then((res) => {
        if (res) {
          this.setData({
            imageCode: res
          });
        }
      });
    },
    verifyImgCode: function (e) {
      let citycode = config.nowCityCode;
      let {
        appNo
      } = config;
      let telephone = this.data.phone;
      let imgCode = this.data.iptImgCode;
      let params = {
        AppNo: appNo,
        CityCode: citycode,
        Mobile: telephone,
        VerificationCodeKey: guidKey,
        VerificationCode: imgCode
      };
      api.getSmsCode(params).then((res) => {
        if (res && res.data && res.data.ResultNo === 0) {
          this.countDown();
          this.resetImgCode();
          wx.showToast({
            title: '发送成功',
            icon: 'none',
            duration: 2000
          });
        } else {
          //测试代码：提示验证码失败原因
          wx.showToast({
            title: res.data.Message ? res.data.Message : '图片验证码不正确',
            icon: 'none',
            duration: 2000
          });
          this.showImgCode();
        }
      });
    },
    resetImgCode: function (e) {
      console.log("resetImgCode");
      this.setData({
        showImageCode: false,
        iptImgCode: ''
      });
    },
    iptCodeChange: function (e) {
      this.setData({
        iptImgCode: e.detail.value
      });
    },
    getVerification() {
      let phone = this.data.phone;
      let reg = /^1([3,8][0-9]|4[5,7,9]|5[0-3,5-9]|6[5,6,7]|7[0,1,2,3,5,6,7,8]|9[1,5,8,9])[0-9]{8}$/;
      console.log('手机格式', reg.test(phone));
      if (time) {
        return;
      } else if (!phone || !reg.test(phone)) {
        wx.showToast({
          title: '手机号码不正确',
          icon: 'none',
          duration: 2000
        })
      } else {
        this.setData({
          showImageCode: true
        });
      }
    },
    countDown: function () {
      let num = 60;
      time = setInterval(() => {
        if (num < 1) {
          this.setData({
            text: '重新发送'
          })
          clearInterval(time);
          time = null;
          return
        }
        this.setData({
          text: num + 'S后重新发送'
        })
        num--;
      }, 1000);
    },
    login: function () {
      return new Promise(function (resolve, rejected) {
        wx.login({
          timeout: function () {},
          success: function (res) {
            if (res.code) {
              resolve(res.code);
            }
          },
          fail: function () {}
        });
      });
    }
  },
  detached: function () {
    this.setData({
      loginType: LOGIN_TYPE_AUTH,
      phone: '',
      text: '获取验证码',
      clickable: false,
      verificationCode: ''
    });
    if (time) {
      clearInterval(time);
      time = null;
    }
  }
})
