// components/tab/tab.js
var radiobehavior=require('./../radiobehavior');
Component({
  /**
   * 组件的属性列表
   */
  behaviors: [radiobehavior],
  externalClasses: ['ext-wrapper'],
  options: {
    multipleSlots: true // 在组件定义时的选项中启用多slot支持
  },
  properties: {
    type: {
      type: String,
      value: "horizontal",
      observer: function() {

      }
    },
    mold: {
      type: Boolean,
      value: false,
      observer: function () {

      }
    },
    category: String
  },

  /**
   * 组件的初始数据
   */
  data: {

  },

  /**
   * 组件的方法列表
   */
  methods: {

  }
})