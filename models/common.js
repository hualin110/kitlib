const user = require('./user.js');
const globals = require('./globals.js');

/**
 * 获取用户登录token
 * 优先读取本地缓存的 userToken（wx.checkSession 校验），
 * 失效或不存在时通过 refreshOpendId 重新获取
 */
function getToken() {
  return new Promise((resolve, rejected) => {
    user.getWxUserInfo().then((wxUserInfo) => {
      if (wxUserInfo && wxUserInfo.userToken) {
        wx.checkSession({
          success: () => {
            return resolve(wxUserInfo.userToken);
          },
          fail: () => {
            globals.refreshOpendId().then((wxUserInfo) => {
              if (wxUserInfo && wxUserInfo.userToken) {
                return resolve(wxUserInfo.userToken);
              }
            });
          }
        })
      } else {
        globals.refreshOpendId().then((wxUserInfo) => {
          if (wxUserInfo && wxUserInfo.userToken) {
            return resolve(wxUserInfo.userToken);
          }
        });
      }
    });
  });
}

module.exports = {
  getToken
};
