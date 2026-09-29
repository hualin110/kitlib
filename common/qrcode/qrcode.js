// common/qrcode/qrcode.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    qrcode: {
      type: "String",
      value: "",
    },
    wechatId: {
      type: "String",
      value: ""
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    showModel: false,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    copyInform() {
      let t = this;
      t.setData({
        showModel: true
      })
    },
    copyConfirm() {
      let t = this;
      let wechatId = t.data.wechatId
      wx.setClipboardData({
        data: wechatId,
        success(res) {
          wx.getClipboardData({
            success(res) {
              t.setData({
                showModel: false
              })
              wx.showToast({
                title: '复制成功'
              });

            }
          })
        }
      })
    },
    copyCancel() {
      let t = this;
      t.setData({
        showModel: false
      })
    },
    closeModel() {
      let t = this;
      t.setData({
        showModel: false
      })
    },
    stopPageScroll: function () {
      return true
    },
    downloadImg() {
      //wx.downloadFile方法：下载文件资源到本地
      wx.showLoading({ title: '保存中…', mask: true });
      wx.downloadFile({
        url: this.data.qrcode, //图片地址
        success: function (res) {
          if (res.statusCode !== 200) {
            wx.hideLoading();
            return wx.showToast({ title: '下载失败', icon: 'none' });
          }
          //wx.saveImageToPhotosAlbum方法：保存图片到系统相册
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath, //图片文件路径
            success: function (data) {
              wx.hideLoading(); //隐藏 loading 提示框
              wx.showModal({
                title: '提示',
                content: '保存成功',
                modalType: false,
              })
            },
            // 接口调用失败的回调函数
            fail: function (err) {
              wx.hideLoading(); //隐藏 loading 提示框
              if (err.errMsg === "saveImageToPhotosAlbum:fail:auth denied" || err.errMsg === "saveImageToPhotosAlbum:fail auth deny" || err.errMsg === "saveImageToPhotosAlbum:fail authorize no response") {
                wx.showModal({
                  title: '提示',
                  content: '需要您授权保存相册',
                  modalType: false,
                  success: modalSuccess => {
                    wx.openSetting({
                      success(settingdata) {
                        console.log("settingdata", settingdata)
                        if (settingdata.authSetting['scope.writePhotosAlbum']) {
                          wx.showModal({
                            title: '提示',
                            content: '获取权限成功,再次点击图片即可保存',
                            modalType: false,
                          })
                        } else {
                          wx.showModal({
                            title: '提示',
                            content: '获取权限失败，将无法保存到相册哦~',
                            modalType: false,
                          })
                        }
                      },
                      fail(failData) {
                        console.log("failData", failData)
                      },
                      complete(finishData) {
                        console.log("finishData", finishData)
                      }
                    })
                  }
                })
              }
            },
            complete(res) {
              wx.hideLoading(); //隐藏 loading 提示框
            }
          })
        }
      })
    },

  }
})