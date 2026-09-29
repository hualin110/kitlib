// components/filter-result/filter-result.js


Component({

  /**
   * 组件的属性列表
   */
  properties: {
    filterConfig:{
      type:Array,
      value:[]
    },
    category:{
      type:String,
      value:''
    }
  },
  externalClasses:['category'],
  /**
   * 组件的初始数据
   */
  data: {

  },
  lifetimes: {},
  /**
   * 组件的方法列表
   */
  methods: {
    switchFilter(e) {
      let { type } = e.currentTarget.dataset;
      let { filterConfig } = this.data;
      for (let [index, item] of filterConfig.entries()) {
        if (item.id === type) {
          item.selected = !item.selected;
          this.setData({
            [`filterConfig[${index}]`]: item
          })
          let { id, label, selected } = item;
          let eDetails = {
            id, label, selected
          },
            eOptions = {};
          this.triggerEvent("change", eDetails, eOptions);
        } else {
          this.setData({
            [`filterConfig[${index}].selected`]: false
          })
        }
      }
    }
  }
})