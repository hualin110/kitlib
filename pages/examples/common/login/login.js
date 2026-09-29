// pages/examples/common/login/login.js
const LOGIN_TYPE_AUTH = 0;
const LOGIN_TYPE_QUICK = 1;

const NAVIGATE_BACK = -1;
const NAVIGATE_CURRENT = 0;
const NAVIGATE_FORWARD = 1;

Page({
  /**
   * 页面的初始数据
   */
  data: {
    loginType: LOGIN_TYPE_AUTH,
    back: 0,
    go: -1,
    goUrl: '',
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    let { type,logintype,back,go,url } = options;
    this.setData({
      loginType: logintype || LOGIN_TYPE_AUTH,
      back: back || 0,
      go: go || -1,
      goUrl: url ? decodeURIComponent(url) : '',
      type: type || ''
    });
    console.log("onLoad:",this.data.goUrl);
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {
    this.setData({
      loginType: LOGIN_TYPE_AUTH,
      go: -1,
      goUrl: '',
      back: 0
    });
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },
  loginSuccess: function (e) {
    console.log("loginSuccess:loginSuccess",this.data.back);
    let t = this;
    let { back,go,type,goUrl } = this.data;
    let navigate = parseInt(go);
    switch (navigate) {
      case NAVIGATE_BACK:
        wx.navigateBack({
          delta: -1,
          success(res) {
            if (goUrl) {
              console.log("goUrl22:",goUrl,type);
              if (type && type == 'web') {
                let currentPages = getCurrentPages();
                let curPageIndex = currentPages.findIndex((page) => page.route == t.route);
                let lastPage = currentPages[curPageIndex - 1];
                if (lastPage) {
                  lastPage.goToPage(goUrl);
                }
              } else {
                wx.redirectTo({
                  url: goUrl
                });
              }
            }
          }
        });
        break;
      case NAVIGATE_CURRENT:
        break;
      case NAVIGATE_FORWARD:
        console.log("goUrl:",goUrl);
        if (goUrl) {
          console.log("goUrl11:",goUrl,type);
          if (type && type == 'web') {
            wx.redirectTo({
              url: `/pages/wshare/wshare?return_url=${ encodeURIComponent(`${ goUrl }`) }&stime=${ new Date().getTime() }`
            });
          } else {
            wx.redirectTo({
              url: goUrl
            });
          }
        }
        break;
      default:
        if (!!back) {
          wx.navigateBack({
            delta: -1,
            success(res) {
              if (goUrl) {
                console.log("goUrl22:",goUrl);
                wx.redirectTo({
                  url: goUrl
                });
              }
            }
          });
        }
        break;
    }
    const eventChannel = this.getOpenerEventChannel();
    if (eventChannel && eventChannel.emit) {
      eventChannel.emit('acceptLoginResult',{ res: 'success' });
    }
  },
  loginCancel: function (e) {
    console.log("loginCancel:loginCancel");
    if (this.data.back || this.data.go == -1) {
      wx.navigateBack({
        delta: -1
      });
    }
    const eventChannel = this.getOpenerEventChannel();
    if (eventChannel && eventChannel.emit) {
      eventChannel.emit('acceptLoginResult',{ res: 'cancel' });
    }
  }
});
