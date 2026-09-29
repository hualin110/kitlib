// common/formreport/formreport.js
var globals = require('./../../models/globals.js');
let config = require('./../../utils/config.js');
let api = require('./../../utils/api.js');
let tmpl = require('./../../models/message.js');
let {
  SUBSCRIBE_MSG_NOTICE,
  SUBSCRIBE_MSG_TEL,
  SUBSCRIBE_MSG_VISIT,
  SUBSCRIBE_MSG_SCORE,
  SUBSCRIBE_MSG_REPORT
} = tmpl;
let collectTmpls = [SUBSCRIBE_MSG_NOTICE, SUBSCRIBE_MSG_TEL, SUBSCRIBE_MSG_VISIT, SUBSCRIBE_MSG_SCORE,SUBSCRIBE_MSG_REPORT];
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    tmplIds:{
      type:Array,
      value:[],
      observer:function(oldValue,newValue){
      }
    } 
  },
  /**
   * 组件的初始数据
   */
  data: {
    openid: '',
    appName: ''
  },
  /**
   * 组件的方法列表
   */
  methods: {
    submitHandler: function (e) {
      let {
        openid,
        appName,
        tmplIds
      } = this.data;
      let systemInfo = wx.getSystemInfoSync();
      let {
        platform
      } = systemInfo;
      let isDev = platform && platform.indexOf('devtools') != -1;
      if (!openid || !appName || !tmplIds || !tmplIds.length|| isDev) return;
      this.requestTmplTimes();
    },
    checkAuth: function () {
      let {tmplIds}=this.data;
      console.log('tmplIds:',tmplIds);
      let checkIds=tmplIds&&tmplIds.length?tmplIds:tmpl.typesGetTemplateIds(collectTmpls).map((tmpl, index) => tmpl.id);
      console.log("checkAuth:tmplIds", tmplIds,checkIds);
      return new Promise((resolve, reject) => {
        wx.getSetting({
          withSubscriptions: true,
          success: (res) => {
            if (res && res.subscriptionsSetting && res.subscriptionsSetting.mainSwitch && res.subscriptionsSetting.itemSettings) {
              const subSettings = res.subscriptionsSetting.itemSettings;
              return resolve(checkIds.filter((tmplId) => subSettings[tmplId] == 'accept'));
            }
            return resolve([]);
          },
          fail: () => resolve([]),
        });
      });
    },
    requestTmplTimes: function () {
      let {
        openid,
        appName
      } = this.data;
      this.checkAuth().then((tmplIds) => {
        // 原日志会直接打印用户 openid，已替换为长度信息
        console.log('TmpIdList: openidLen=', openid && openid.length, 'appName=', appName, 'tmplCount=', tmplIds && tmplIds.length);
        if (tmplIds && tmplIds.length && wx.hasOwnProperty('requestSubscribeMessage')) {
          this.dealReqSubPromises(tmplIds, 0);
        }
      });
    },
    dealReqSubPromises: function (tmplIds, index) {
      console.log("dealReqSubPromises",index);
      let {
        openid,
        appName
      } = this.data;
      let nums = Math.ceil(tmplIds.length / 3);
      let citycode = config.nowCityCode;
      if (index < nums) {
        let tmpls = tmplIds.slice(3 * index, 3 * (index + 1));
        console.log("tmpls", tmpls);
        return new Promise((resolve, reject) => {
          wx.requestSubscribeMessage({
            tmplIds: tmpls,
            success: function (res) {
              console.log('requestTmplTimes:success', res);
              let params = {
                OpenId: openid,
                AppName: appName,
                TmpIdList: tmpls,
              };
              api.reportFormId({
                params,
                citycode,
              }).then((res) => {
                  console.log('reportFormId:', res);
                });
              return resolve();
            },
            fail: function (err) {
              console.log('requestTmplTimes:fail', err);
              return resolve();
            },
          });
        }).then(() => this.dealReqSubPromises(tmplIds, index + 1));
      }
    }
  },
  attached: function () {
    globals.getOpenId().then((wxUserInfo) => {
      if (wxUserInfo && wxUserInfo.openid) {
        this.setData({
          openid: wxUserInfo.openid,
          appName: config.appNo,
        });
      }
    });
  },
});