// components/webp/webp.js
const sizeEnum = [{
  w: 180,
  h: 130
}, {
  w: 300,
  h: 210
}, {
  w: 450,
  h: 320
}, {
  w: 600,
  h: 420
}, {
  w: 800,
  h: 560
}, {
  w: 1000,
  h: 700
}];

const patEnum = [{
  name: '',
  tmpl: '_wxh_w',
}, {
  name: '',
  tmpl: '_wxh_c',
}, {
  name: '',
  tmpl: '_w_h',
}];

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    src: {
      type: String,
      value: '',
      observer: function(newVal, oldVal) {
        if (!newVal) return;
        this.setNewUrl(newVal);
      }
    },
    mode: {
      type: String,
      value: 'scaleToFill',
      observer: function(newVal, oldVal) {}
    },
    defaultImg: String,
    width: Number,
    height: Number,
    pattern: String,
    postfix: String
  },
  externalClasses: ["imgstyle"],
  /**
   * 组件的初始数据
   */
  data: {
    url: '',
    loading: true
  },
  /**
   * 组件的方法列表
   */
  methods: {
    loadError: function(e) {
      let defaultImg = this.data.defaultImg;
      let {src,url}=this.data;
      if(url!=src){
        this.setData({
          url: src,
          loading: false
        });
      }else if (defaultImg) {
        this.setData({
          url: defaultImg,
          loading: false
        });
      } else {
        this.setData({
          loading: false
        });
      }
      this.triggerEvent('error', {}, {});
    },
    loadSuccess: function(e) {
      this.triggerEvent('load', {}, {});
      this.setData({
        loading: false
      })
    },
    isSizeExisted: function(url) {
      let reg = /_\d+[_|x]\d+(_[c|w])?(\.(jpg|png|jpeg))?$/gi;
      return reg.test(url);
    },
    getFitSize: function(pattern, width, height) {
      if (pattern&&width&&height) {
        let largerSize = sizeEnum.filter((size, sidx) => size['w'] >= parseInt(width) && size['h'] >= parseInt(height));
        console.log("largerSize:", largerSize);
        let defaultSize = {
          w: 1000,
          h: 700
        };
        if (largerSize && largerSize.length > 0) {
          let mostFitSize = largerSize.reduce((prev, cur, cidx, arr) => {
            // console.log("prev,cur", prev, cur);
            if (prev.w * prev.h <= cur.w * cur.h) {
              return prev;
            } else {
              return cur;
            }
          }, defaultSize);
          console.log("mostFitSize:", mostFitSize);
          return mostFitSize;
        } else {
          return defaultSize;
        }
      }
    },
    suffix: function(pattern, width, height) {
      switch (pattern) {
        case 'wxh_c':
          return `_${width}x${height}_c`;
          break;
        case 'wxh_w':
          return `_${width}x${height}_w`;
          break;
        case 'w_h':
          return `_${width}_${height}`;
          break;
      }
    },
    setNewUrl:function(src){
      var t = this;
      let {
        pattern,
        width,
        height,
        postfix,
        extraData
      } = t.data;
      let newSrc=src;
      let isRemoteUrl = /^http[s]?:\/\/([\w-]+\.)+[\w-]+(\/[\w-.\/?%&=]*)?$/.test(src);
      let sizeExisted = t.isSizeExisted(src);
      if (isRemoteUrl && !sizeExisted) {
        if (postfix) {
          newSrc = [src, postfix].join('??');
        } else {
          let fitSize = t.getFitSize(pattern, width, height);
          let suffix = '';
          // 图片 CDN 域名判断：开源版改为通用判断，如有专属图床需特殊处理请自行扩展
          if (pattern == 'w_h' && /(^|\/\/)your-image-cdn\.example\.com\//.test(src)) {
            suffix = fitSize ? t.suffix('wxh_w', fitSize.w, fitSize.h) : '';
          } else {
            suffix = pattern && fitSize ? t.suffix(pattern, fitSize.w, fitSize.h) : '';
          }
          let reg = /\.(jpg|png|jpeg)$/i;
          if (reg.test(src)) {
            newSrc = src.replace(reg, [suffix, '$&'].join(''));
          } else {
            newSrc = [src, suffix].join('');
          }
        }
      }
      t.setData({
        url: newSrc
      })
      // wx.getSystemInfo({
      //   success: function (res) {
      //     if (res.platform == "android"&&!postfix) {
      //       t.setData({
      //         url: newSrc + "?x-oss-process=image/format,webp"
      //       });
      //     } else {
      //       t.setData({
      //         url: newSrc
      //       });
      //     }
      //   }
      // });
    } 
  },
  attached: function() {
    this.setData({
      loading: true
    });
  },
  ready: function() {
    let t=this;
    this.setNewUrl(this.data.src);
  }
})