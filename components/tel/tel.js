// components/tel/tel.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    phone: String
  },

  /**
   * 组件的初始数据
   */
  data: {
    phone:''
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onTap: function(e) {
      let phone = this.data.phone;
      let t = this;
      if (!phone) return;
      t.triggerEvent('tap', {}, {});
      wx.getSystemInfo({
        success: function(res) {
          console.log("onTap:", res);
          if (res && res.platform == 'android') {
            wx.showModal({
              title: phone.split(',').join('转'),
              content: '（如拨打有问题，可手动输入）',
              confirmColor: '#E2594A',
              confirmText: '拨打',
              success: (res) => {
                if (res && res.confirm) {
                  wx.makePhoneCall({
                    phoneNumber: phone,
                    success: (res) => {
                      t.triggerEvent('confirm', {}, {});
                    },
                    fail: (err) => {
                      t.triggerEvent('cancel', {}, {});
                    }
                  });
                }
              },
              fail: (err) => {
                console.log("");
              }
            });
          } else {
            wx.makePhoneCall({
              phoneNumber: phone,
              success: (res) => {
                t.triggerEvent('confirm', {}, {});
              },
              fail: (err) => {
                t.triggerEvent('cancel', {}, {});
              }
            });
          }
        },
      })
    }
  }
})