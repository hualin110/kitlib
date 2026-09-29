// pages/wshare/wshare.js
var config = require('./../../utils/config.js');
let shareImg='';
Page({

  /**
   * 页面的初始数据
   */
  data: {
	  url:''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
		if (options.return_url){
			let return_url = decodeURIComponent(options.return_url);
      console.log("return_url:", return_url);
      let search = return_url.indexOf("?") ==-1 ? '?sem=' + config.sem + '&hmpl=' + config.hmpl : '&sem=' + config.sem + '&hmpl=' + config.hmpl;
      console.log("search:", search);
      console.log("url:", return_url + search);
			this.setData({
        url: return_url + search
			})
		} else if (options.webview_url){
			let return_url = decodeURIComponent(options.webview_url);
			this.setData({
				url: return_url
			})
    }else{
			wx.navigateBack({ delta: 2 });
		}
    if(options.shareimg){
      shareImg = options.shareimg;
    }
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
		  url: ''
	  })
    shareImg='';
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

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function (options) {
	  if (options.from === 'button') {
		  // 来自页面内转发按钮
	  }
	  let citycode = config.nowCityCode;
	  var webview_url = options.webViewUrl;
    // console.log(webview_url)
    webview_url = webview_url.replace(new RegExp("(^|&)hmpl=([^&]*)(&|$)"), "");
    let title = '小程序示例';
    let path='';
    let shareObj={};
    if(shareImg){
      path = '/pages/wshare/wshare?citycode=' + citycode + '&webview_url=' + encodeURIComponent(webview_url) + '&shareimg=' + shareImg;
      shareObj = {
        title: title,
        path: path,
        imageUrl: shareImg
      };
    }else{
      path = '/pages/wshare/wshare?citycode=' + citycode + '&webview_url=' + encodeURIComponent(webview_url);
      shareObj ={
        title: title,
        path: path
      };
    }
    return shareObj;
  }
})