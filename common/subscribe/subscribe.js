// common/subscribe/subscribe.js
var api = require('./../../utils/api.js');
var config = require('./../../utils/config.js');
Component({
  /**
   * 组件的属性列表
   */
  externalClasses: ['ext-wrapper'],
  properties: {
    openid: {
      type: "String",
      value: ""
    },
    appName: {
      type: "String",
      value: "WeChat_Card"
    },
    templateIds: {
      type: "Array",
      value: []
    },
  },
  /**
   * 组件的初始数据
   */
  data: {
  },
  /**
   * 组件的方法列表
   */
  methods: {
    subscribe: function () {
      let t = this;
      let info = wx.getSystemInfoSync();
      let templateIds = t.data.templateIds;
      let scope = 'scope.subscribeMessage'
      wx.getSetting({
        withSubscriptions: true,
        success(res) {
          if (!(res && res.subscriptionsSetting && res.subscriptionsSetting.mainSwitch)) {
            t.show()
          } else {
            if (wx.requestSubscribeMessage) {
              if (info && info.system.indexOf('iOS') != -1) {
                let version = t.compareVersion(info.version, '7.0.6')
                if (version >= 1) {
                  t.requestSub(templateIds)
                } else {
                  t.requestSub(templateIds)
                }
              } else if (info && info.system.indexOf('Android') != -1) {
                let version = t.compareVersion(info.version, '7.0.7')
                if (version >= 1) {
                  t.requestSub(templateIds)
                } else {
                  t.requestSub(templateIds)
                }
              }
            } else {
              wx.showModal({
                title: '提示',
                content: '当前微信版本太低，请升级微信版本后重试！'
              })
            }
          }
        }
      })
    },
    show: function () {
      let t = this;
      wx.showModal({
        title: '提示',
        content: '允许订阅此消息',
        success(res) {
          if (res.confirm) {
            wx.openSetting({
              complete() {
                console.log('打开成功')
              }
            })
          }
        }
      })
    },
    accpact: function (formId) {
      let t = this;
      let openid = t.data.openid;
      let appName = t.data.appName;
      if (!openid || !formId || !formId.length) return
      let params = {
        OpenId: openid,
        AppName: appName,
        TmpIdList: formId
      };
      api.reportFormId({
        params,
        citycode: config.nowCityCode
      }).then((res) => {
        if (res && res.data.Result) {
          console.log('订阅成功')
          t.triggerEvent('success', {}, {});
        } else {
          t.triggerEvent('fail', {}, {});
          console.log('订阅失败')
        }
        t.triggerEvent('complete', {}, {});

      });
    },
    // 比较版本号  v1>v2 return 1  v1=v2 return 0  v1=v2 return -1 
    compareVersion: function (v1, v2) {
      v1 = v1.split('.')
      v2 = v2.split('.')
      var len = Math.max(v1.length, v2.length)
      while (v1.length < len) {
        v1.push('0')
      }
      while (v2.length < len) {
        v2.push('0')
      }
      for (var i = 0; i < len; i++) {
        var num1 = parseInt(v1[i])
        var num2 = parseInt(v2[i])
        if (num1 > num2) {
          return 1
        } else if (num1 < num2) {
          return -1
        }
      }
      return 0
    },
    requestSub: function (templateIds) {
      let t = this;
      let acceptTmpList = [];
      wx.requestSubscribeMessage({
        tmplIds: templateIds,
        success(res) {
          templateIds.forEach(item => {
            for (var id in res) {
              if (item == id) {
                if (res[id] == 'accept') {
                  acceptTmpList.push(item);
                  console.log('接受')
                  t.triggerEvent('success', {}, {});
                } else if (res[id] == 'reject') {
                  console.log('拒绝')
                  t.triggerEvent('fail', {}, {});
                }
              }
            }
          });
          t.accpact(acceptTmpList)
        },
        fail(res) {
          t.triggerEvent('fail', {}, {});
        }
      })
    },
  }
})
