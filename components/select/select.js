// components/select/select.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    options: {
      type: Array,
      value: [],
      observer: function (newValue, oldValue) {
        console.log("properties:", newValue, oldValue);
        if (newValue) {
          this.showPage();
        }
      }
    },
    selectValue: {
      type: String,
      value: "",
      observer: function () { }
    },
    type: {
      type: String,
      value: "",
      observer: function () { }
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    showSelect: false,
    selected: 1,
    showText: '',
    windowHeight: '',
    windowWidth: ''
  },


  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e) {
      let dataList = this.data.options;
      for (var i = 0; i < dataList.length; i++) {
        if (dataList[i].value == e.currentTarget.dataset.value) {
          dataList[i].selected = true;
        } else {
          dataList[i].selected = false;
        }
      }
      this.setData({
        showText: e.currentTarget.dataset.label,
        showSelect: false,
        selected: 2,
        options: dataList
      })

      var selectedOption = e.currentTarget.dataset.value;
      console.log("selectedOption", selectedOption);
      this.triggerEvent("change", { selectedOption })
    },
    showPage() {
      var t = this;
      wx.getSystemInfo({
        success: function (res) {
          let height = res.windowHeight;
          let width = res.windowWidth;
          t.setData({
            windowHeight: height,
            windowWidth: width
          })
        }
      })
      let dataList = t.data.options;
      let len = t.data.options.length;
      let defaultValue = t.data.selectValue;
      let showText = '';
      let selectedOption = "";
      for (var i = 0; i < len; i++) {
        if (dataList[i].value == defaultValue) {
          dataList[i].selected = true;
          selectedOption = dataList[i].value
          showText = dataList[i].label;
          this.setData({
            selected: 2
          })
        } else {
          dataList[i].selected = false;
        }
      }
      this.setData({
        showText: showText,
        options: dataList,
      })
      console.log("selectedOption", selectedOption);
      this.triggerEvent("change", { selectedOption })
    },
    close() {
      this.setData({
        showSelect: false
      })
    },
    showList() {
      this.setData({
        showSelect: true
      })
    }
  }
})
