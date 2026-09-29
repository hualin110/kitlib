// common/sharemenu/sharemenu.js
var api = require('./../../utils/api.js');
var launch = require('./../../utils/launch.js');
var globals = require('./../../models/globals.js');
var config = require('./../../utils/config.js');
Component({
  /**
   * 组件的属性列表
   */
  options: {
    multipleSlots: true // 在组件定义时的选项中启用多 slot 支持
  },
  properties: {
    items: {
      type: "Array",
      value: [],
      observer: function () {}
    },
    customStyle: {
      type: "String",
      value: ""
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    isShareFriends: false,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    specialShare() {
      this.setData({
        isShareFriends: true
      });
    },
    shareClickHandler(e) {
      this.setData({
        isShareFriends: false
      });
      const {
        title = ''
      } = e.currentTarget.dataset || {};
      // 保留原有 title 分支逻辑…
      let items = this.data.items
      if (title == 'share') {
        this.triggerEvent('confirm', items[0]);
      } else if (title == 'cancel') {
        this.triggerEvent('cancel', {});
      } else {
        this.triggerEvent('close', {});
      }
    },
    stopPageScroll() {
      return true;
    },
    pushSend(e) {
      let t = this;

      let mpappid = config.mpappid ? config.mpappid : ""
      let date = new Date();
      let year = date.getFullYear();
      let month = date.getMonth() + 1;
      let day = date.getDate();
      let hour = date.getHours();
      let minute = date.getMinutes();
      let items = t.data.items
      this.triggerEvent('confirm', items[1]);
      items.forEach(item => {
        if (item.id == 'sharetimeline') {
          items = item
        }
      })
      let extra = items.extra
      let newsdate = extra.time ? extra.time : year + '-' + month + '-' + day + ' ' + hour + ':' + minute;
      let citycode = extra ? extra.cityCode : "";
      let cityName = extra ? extra.cityname : "";
      let title = extra ? extra.title : "";
      let remark = extra ? extra.remark : "";
      let url = extra ? extra.url : "";
      let template_id = extra ? extra.template_id : "";
      globals.getOpenId().then(openIdInfo => {
        if (openIdInfo && openIdInfo.openid) {
          let params = {
            cityName,
            PushBody: {
              touser: openIdInfo.openid,
              mp_template_msg: {
                appid: config.mpappid,
                template_id: template_id,
                url: url,
                data: {
                  keyword1: {
                    value: title
                  },
                  keyword2: {
                    value: `来自${config.appNo || '小程序'}（${newsdate}）`
                  },
                  remark: {
                    value: remark,
                  }
                }
              }
            }
          };

          api.sendUniformMsg({
            params,
            citycode
          }).then(res => {
            if (res && res.data && res.data.Result) {
              try {
                let msg = JSON.parse(res.data.Result.Msg);
                if (msg.errcode == 0 && msg.errmsg == 'ok') {
                  wx.showModal({
                    title: '提示',
                    content: '已推送至公众号，请前往公众号继续分享到朋友圈',
                    showCancel: false,
                    success(res) {
                      if (res.confirm) {
                        console.log('用户点击确定');
                      } else if (res.cancel) {
                        console.log('用户点击取消');
                      }
                    }
                  });
                } else if (msg.errcode == 43004) {
                  let scene = launch.getLaunchParams().scene
                  if (scene == '1047' || scene == '1124') {
                    wx.showModal({
                      title: '推送失败',
                      content: '请先关注公众号',
                      success(res) {
                        if (res.confirm) {
                          wx.navigateTo({
                            url: '/pages/news/account/account',
                          })
                        }
                      }
                    })
                  } else {
                    wx.showModal({
                      title: '推送失败',
                      content: '请先关注公众号',
                      showCancel: false,
                      success(res) {
                        if (res.confirm) {
                          console.log('用户点击确定')
                        }
                      }
                    })
                  }
                } else {
                  console.log("失败")
                  wx.showModal({
                    title: '提示',
                    content: '推送失败',
                    showCancel: false,
                    success(res) {
                      if (res.confirm) {
                        console.log('用户点击确定');
                      }
                    }
                  });
                }
              } catch (e) {
                console.error('pushSend: parse Msg failed', e, res.data.Result.Msg);
                return wx.showModal({ title: '提示', content: '推送失败', showCancel: false });
              }
            } else {
              console.log("失败")
              wx.showModal({
                title: '提示',
                content: '推送失败',
                showCancel: false,
                success(res) {
                  if (res.confirm) {
                    console.log('用户点击确定');
                  }
                }
              });
            }
            t.setData({
              isShareFriends: false
            })
          })
        } else {
          t.setData({
            isShareFriends: false
          })
          console.log("失败")
          wx.showModal({
            title: '提示',
            content: '推送失败',
            showCancel: false,
            success(res) {
              if (res.confirm) {
                console.log('用户点击确定');
              }
            }
          });
        }
      });
    },
  },
})