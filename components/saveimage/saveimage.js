// components/saveimage/saveimage.js
var ctx;
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    url:{
      type:String,
      value: '',
      observer:function(){
        this.drawImage();
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    ready:false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    previewImg:function(e){
      wx.previewImage({
        urls: [this.data.url],
      })
    },
    imgLoad:function(e){
      // this.drawImage();
    },
    imgError:function(e){
      console.log("imgError:",e);
    },
    saveimage:function(e){
      if(this.data.ready){
        wx.canvasToTempFilePath({
          canvasId: 'imgCanvas',
          fileType:'jpg',
          success: function (res) {
            console.log(res.tempFilePath);
            wx.saveFile({
              tempFilePath:res.tempFilePath,
              success:function(res){
                console.log(res.savedFilePath);
              },
              fail:function(err){

              }
            });
          },
          fail:function(err){
            console.log(err);
          }
        },this);
      }
    },
    drawImage: function () {
      let canvasId = 'imgCanvas';
      ctx = wx.createCanvasContext(canvasId, this);
      let t = this;
      let url = this.data.url;
      wx.getSystemInfo({
        success: function (res) {
          let dpr = res.pixelRatio;
          let dw, dh, sw, sh;
          dw = dh = 430;
          sw = sh = 430 / dpr;
          ctx.drawImage(url, 0, 0, dw, dh, 0, 0, sw, sh);
          ctx.draw(false, function (res) {
            console.log("res", res);
            t.setData({
              ready: true
            });
          });
        },
      })
    }
  },
  ready:function(){
    // this.drawImage();
  }
})
