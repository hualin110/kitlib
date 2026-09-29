// pages/examples/common/sharemenu/sharemenu.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {},

  /**
   * 组件的初始数据
   */
  data: {
    items: [{
      id: "share",
      label: "发送给朋友",
      value: "share",
      icon: "",
    }, {
      id: "sharetimeline",
      label: "分享到朋友圈",
      value: "sharetimeline",
      icon: "",
      extra: {
        cityCode: "YOUR_CITYCODE",
        cityname: "YOUR_CITYNAME",
        template_id: 'YOUR_TEMPLATE_ID',
        url: "https://your-domain.example.com/your-page.html?param1=xxx",
        title: "示例分享标题",
        time: "2022-6-8 14:06",
        remark: "示例备注"
      }
    }],
    customStyle: "default",
  },

  /**
   * 组件的方法列表
   */
  methods: {
    confirm(e) {
      console.log('选择菜单项', e)
    },
    cancel(e) {
      console.log("点击取消", e)
    },
    close(e) {
      console.log("关闭遮罩层", e)
    }
  },
})