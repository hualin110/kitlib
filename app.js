//app.js
App({
  onLaunch: function () {
    // 展示本地存储能力
    var logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录：将 res.code 发送到后台换取 openId, sessionKey, unionId
    wx.login({
      success: res => {
        // res.code 提交给后端完成登录（参考 common/wxlogin、common/login 模块）
      }
    })

    // 获取用户信息：wx.getUserInfo / scope.userInfo 已废弃，
    // 如需头像昵称请在页面内通过 open-type 或 wx.getUserProfile 获取
  },
  globalData: {
    userInfo: null
  }
})