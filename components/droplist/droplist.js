// components/droplist/droplist.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    label: {
      type: String,
      value: "",
      observer: function () { }
    },
    icon: {
      type: String,
      value: "",
      observer: function () { }
    },
    selected: {
      type: String,
      value: "",
      observer: function (newval,oldval) {
        console.log(newval)
        if(newval){
          this.setData({
            showValue: newval
          })
        }
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    folded: "", 
    showValue:""
  },
ready:function(){
  var showValue = this.data.showValue;
  if (showValue == "false") {
    this.setData({
      folded: true,
    })
  }
},

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
        this.setData({
          folded: !this.data.folded,
        })
      var folded = e.currentTarget.dataset.label;
      this.triggerEvent("change", { folded })
    },
  },

})
