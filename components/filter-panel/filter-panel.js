// components/filter-panel/filter-panel.js
const modalbehavior = require('./../modalbehavior');

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    buttons: {
      type: 'Array',
      value: [{
        text: '确定',
        type: 2
      }, {
        text: '重置',
        type: 3
      }],
    },
    visible: {
      type: Boolean,
      value: true
    },
    category: {
      type: String,
      value: ''
    }
  },
  behaviors: [modalbehavior],
  observers: {
  },
  lifetimes: {
    attached() {
    }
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