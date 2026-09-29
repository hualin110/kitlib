// components/mynavigator/mynavigator.js
// 目标小程序配置：开源版仅作示例，请使用方替换为自己的小程序 appid
const programs = [{
  name: '示例小程序A',
  appName: 'WeChat_Demo_A',
  appId: 'YOUR_APPID_A', // TODO: 替换为你的目标小程序 appid
  reportEnabled: true
}, {
  name: '示例小程序B',
  appName: 'WeChat_Demo_B',
  appId: 'YOUR_APPID_B', // TODO: 替换为你的目标小程序 appid
  reportEnabled: false
}];
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    url: String,
    openType: String,
    target: String,
    appId:String,
    path:String,
    extraData:Object,
    version:String
  },

  /**
   * 组件的初始数据
   */
  data: {
    title: "",
    index: "",
    reportEnabled:false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    goto: function(e) {
      console.log("mynavigator:goto", e);
    },
    gotoMiniProgramSuccess:function(e){
      console.log("gotoMiniProgramSuccess:",e);
      // this.triggerEvent('',e);
    },
    gotoMiniProgramFail: function (e) {
      console.log("gotoMiniProgramFail:", e);
    }
  },
  attached:function(){
    let accountInfo=wx.getAccountInfoSync();
    console.log('accountInfo1111:', accountInfo);
    if (accountInfo && accountInfo.miniProgram&& accountInfo.miniProgram.appId){
      console.log('accountInfo:', accountInfo);
      let reportConfig = programs.filter((program, index) => program.appId == accountInfo.miniProgram.appId);
      let reportEnabled = !!(reportConfig && reportConfig[0] && reportConfig.reportEnabled);
      this.setData({
        reportEnabled
      });
    }
  },
  ready: function() {
    let {
      title,
      index
    } = this.dataset;
    this.setData({
      title: title,
      index: index
    });
  }
})