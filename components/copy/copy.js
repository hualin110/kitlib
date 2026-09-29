// common/copy/copy.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    content: {
      type: Object,
      value: {},
      observer: function () {},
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
    showModel: false,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    copyInform(){
      let t = this;
      let content = t.data.content;
      if (typeof (content) === 'object'){
        t.setData({
          showModel: true
        })
      }else{
        wx.setClipboardData({
          data: obj,
          success(res) {
            wx.getClipboardData({
              success(res) {
                wx.showToast({
                  title: '复制成功'
                });
                t.triggerEvent('success', {}, {});
              },
              fail(res){
                t.triggerEvent('fail', {}, {});
              }
            })
          }
        })
      }
    },
    copyConfirm() {
      let t = this;
      let content = t.data.content;
      let obj = '';
      obj = content.browse ? '已有' + content.browse +'位用户正在关注此房源'+ '\n' : '';
      obj = content.estateName ? obj +  '🌟小区：' + content.estateName + '\n' : obj;
      // obj = content.estExtName ? '🌟小区：' + content.estExtName + '\n' : '';
      obj = content.property ? obj + '🎉物业类型：' + content.property + '\n' : obj;
      obj = content.floor ? obj + '🎉楼层：' + content.floor + '\n' : obj;
      obj = content.room && content.hall ? obj + '🔥户型：' + content.room + '室' + content.hall + '厅' + '\n' : obj;
      obj = content.room && !content.hall ? obj + '🔥户型：' + content.room + '室' + '\n' : obj;
      obj = !content.room && content.hall ? obj + '🔥户型：' + content.hall + '厅' + '\n' : obj;
      obj = content.total ? obj + '👑总价：' + content.total + '\n' : obj;
      obj = content.staffName ? obj + '👥联系人：' + content.staffName + '\n' : obj;
      obj = content.staffMobile ? obj + '💬联系电话：' + content.staffMobile + '\n' : obj;
      wx.setClipboardData({
        data: obj,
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
    copyCancel(){
      let t = this;
      t.setData({
        showModel: false
      })
    },
    closeModel(){
      let t = this;
      t.setData({
        showModel: false
      })
    },
    stopPageScroll: function () { return true },
  }
})
