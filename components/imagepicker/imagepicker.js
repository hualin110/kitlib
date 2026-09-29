// common/imagepicker/imagepicker.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    urls: {
      type: Array,
      value: [],
      observer: function () {
      }
    },
    type: {
      type: "String",
      value: ""
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    selectedUrl: [],
    showModel: false,
    percent: 0,
    progressNum: 0,
    isDownload: false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    imgError: function (e) {
      console.log("imgError:", e);
    },
    saveHouse: function () {
      let t = this;
      t.clear();
      t.setData({
        showModel: true
      })
    },
    closeModel: function () {
      let t = this;
      t.setData({
        showModel: false
      })
    },
    holdModel: function () { },
    stopPageScroll: function () { return true },
    clear: function () {
      let t = this;
      let urls = t.data.urls;
      urls.forEach(item => {
        item.selected = false
        item.serial = ''
      })
      t.setData({
        urls,
        showModel: false,
        percent: 0,
        progressNum: 0,
        isDownload: false
      })
    },
    selectImg: function (e) {
      let t = this;
      let urls = t.data.urls;
      let selectedUrl = t.data.selectedUrl;
      let imgUrl = e.currentTarget.dataset.url;
      let num = e.currentTarget.dataset.serial || 0;
      urls.forEach((item, index) => {
        if (item.url == imgUrl) {
          if (item.selected) {
            item.serial = '';
            selectedUrl.splice(num - 1, 1)
            urls.forEach(item => {
              if (num < item.serial) {
                item.serial--
              }
            })
          } else {
            // 最多保存九张图片
            if (selectedUrl.length >= 9) {
              wx.showToast({
                icon: 'none',
                title: '最多只能选9张图片',
              })
              return
            };
            item.serial = selectedUrl.length + 1;
            selectedUrl.push(item.url)
          }
          item.selected = !item.selected
        }

      })
      t.setData({
        urls,
        selectedUrl
      })
    },
    saveImage: function () {
      let t = this;
      let selectedUrl = t.data.selectedUrl;
      if (!selectedUrl.length) return
      t.setData({
        isDownload: true
      })
      t.queue(selectedUrl)
        .then(res => {
          wx.showToast({
            icon: 'success',
            title: '已保存到相册'
          });
          t.clear()
          t.triggerEvent('success', {}, {});
          t.triggerEvent('complete', {}, {});
        })
        .catch(err => {
          t.triggerEvent('fail', {}, {});
        })
    },
    queue(urls) {
      let promise = Promise.resolve()
      urls.forEach((url, index) => {
        promise = promise.then(() => {
          return this.download(url, index)
        })
      })
      return promise
    },
    // 下载
    download(url, index) {
      let t = this;
      let selectedUrl = t.data.selectedUrl;
      let fileName = new Date().valueOf();
      return new Promise((resolve, reject) => {
        wx.downloadFile({
          url: url,
          filePath: wx.env.USER_DATA_PATH + '/' + fileName + '.jpg',
          success: function (res) {
            var temp = res.filePath
            wx.saveImageToPhotosAlbum({
              filePath: temp,
              success: function (res) {
                let percent = (1 / selectedUrl.length) * 100 * (index + 1)
                t.setData({
                  progressNum: percent.toFixed(0),
                  percent
                })
                resolve(res)
              },
              fail: function (err) {
                reject(res)
              }
            })
          },
          fail: function (err) {
            reject(err)
          }
        })
      })
    },
  },
  ready: function () {
    let t = this;
    let urls = t.data.urls;
    urls = urls.map(item => {
      let obj = {}
      obj.url = item; //图片url
      obj.selected = false //是否选择
      obj.serial = '' //排序
      return item = obj
    })
    t.setData({
      urls
    })
  }
})
