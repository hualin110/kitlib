const api = require('./../utils/api.js');
var config = require('./../utils/config.js');
var user = require('./../models/user.js');
var globals = require('./../models/globals.js');
var {
  getToken
} = require('./../models/common.js');
var {
  mask
} = require('./../utils/util.js');

module.exports = Behavior({
  data: {
    ready: true,
  },
  attached: function () {
    console.log("attached:");
    globals.refreshOpendId().then(() => {
      this.setData({
        ready: true
      });
    });
  },
  methods: {
    getPhoneNumber: function (e) {
      let {
        iv,
        encryptedData
      } = e.detail;
      // 原日志会打印完整 iv/encryptedData 事件对象，存在敏感数据泄露风险
      console.log("getPhoneNumber triggered, ivLen=", iv && iv.length, "encryptedDataLen=", encryptedData && encryptedData.length);
      if (iv && encryptedData) {
        getToken().then((wxLoginToken) => {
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
            // 响应里包含 Phone/UserToken/UserId，仅打印业务结果码
            console.log("phoneNumberLogin resultNo=", res && res.data && res.data.ResultNo, "maskedResult=", mask(res && res.data && res.data.Result));
            if (res && res.data && res.data.ResultNo === 0 && res.data.Result) {
              let userInfo = {
                userId: res.data.Result.UserId,
                phone: res.data.Result.Phone,
                nickName: res.data.Result.NickName,
                avatar: res.data.Result.UserPhotoUrl,
                userToken: res.data.Result.UserToken
              };
              user.setWxUserInfo({
                telephone: res.data.Result.Phone
              });
              user.setUserInfo(userInfo);
              user.saveUserInfo(userInfo);
              // 原 pushMessage(citycode, staffno, userInfo.phone) 依赖内部业务（推送通知给经纪人），
              // 开源版由消费方自行处理；成功事件已通过 triggerEvent('success') 抛出
              this.triggerEvent('success', Object.assign({}, e.detail), {});
            }
          });
        });
      } else {
        this.triggerEvent('fail', {}, {});
      }
    }
  }
});