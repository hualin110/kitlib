const api = require('./../utils/api.js');
const config = require('./../utils/config.js');
var user = require('./user.js');
var {
  mask
} = require('./../utils/util.js');

var openid = '';

function getOpenId() {
  return new Promise(function (resolve, rejected) {
    user.getWxUserInfo().then((wxUserInfo) => {
      if (wxUserInfo && wxUserInfo.openid) {
        if (!openid) {
          openid = wxUserInfo.openid;
        }
        return resolve(wxUserInfo);
      } else {
        refreshOpendId().then((newWxUserInfo) => {
          return resolve(newWxUserInfo)
        });
      }
    });
  });
}

function refreshOpendId() {
  return Promise.all([login(), getUserInfo(), user.getWxUserProfile()]).then(([code, info, profile]) => {
    let {
      userInfo,
      encryptedData,
      iv
    } = info || {};
    let {
      nickName,
      avatarUrl
    } = profile||userInfo|| {};
    return api.getWxOpenId({
      params: {
        Code: code,
        ImgPath: avatarUrl || '',
        NickName: nickName || '',
        encryptedData: encryptedData || '',
        iv: iv || ''
      },
      citycode: config.nowCityCode
    }).then((res) => {
      if (res && res.data && res.data.ResultNo == 0 && res.data.Result) {
        // 响应含 OpenId/UnionId/UserToken，仅打印业务结果码与脱敏结果
        console.log("wxUserRes: resultNo=", res.data.ResultNo, 'maskedResult=', mask(res.data.Result));
        let openId = res.data.Result.OpenId;
        let unionId = res.data.Result.WeiXinUnionID;
        let userToken = res.data.Result.UserToken;
        user.setWxUserInfo({
          openid: openId,
          avatar: avatarUrl || '',
          nickName: nickName || '',
          unionid: unionId || '',
          userToken: userToken || ''
        });
      }
      return user.getWxUserInfo();
    });
  });
}

function login() {
  return new Promise(function (resolve, rejected) {
    wx.login({
      timeout: function () {},
      success: function (res) {
        // 登录 code 也属于敏感凭证，仅打印长度
        console.log("login:success, codeLen=", res && res.code && res.code.length);
        if (res.code) {
          return resolve(res.code);
        }
      },
      fail: function (err) {
        console.log("login:fail:", err);
        return resolve();
      }
    });
  });
}

function getUserInfo() {
  return new Promise((resolve, reject) => {
    wx.getUserInfo({
      withCredentials: true,
      success: res => {
        if (res && res.userInfo) {
          return resolve(res);
        }
      },
      fail: err => {
        return resolve();
      }
    });
  });
}

module.exports = {
  getOpenId,
  getWxOpenId: getOpenId, // 兼容既有调用方的历史命名
  refreshOpendId
};
