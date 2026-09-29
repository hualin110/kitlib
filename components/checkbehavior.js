module.exports = Behavior({
  properties: {
    options: {
      type: "array",
      value: [],
      observer: function () { }
    }
  },
  data: {
  },
  lifetimes: {
    ready: function () {
      this.notifyChangeSelectOption();
    }
  },
  methods: {
    onItemTap: function (e) {
      console.log("onItemTap:", e);
      var selectedValue = e.currentTarget.dataset.value;
      this.changeSelectOption(selectedValue);
    },
    changeSelectOption(value) {
      this.selectOption(value);
      this.notifyChangeSelectOption();
    },
    selectOption(value) {
      var options = this.data.options;
      if (!value) {
        options.forEach(function (item, index) {
          if (item.value === value) {
            item.selected = true;
          } else {
            item.selected = false;
          }
        });
      } else {
        options.forEach((item) =>{
          if(item.value===value){
            item.selected = !item.selected
            let emptyItem=options.find((item) => item.value === "");
            if(emptyItem){
              emptyItem.selected = !options.some((item)=>item.selected);
            }
          }
        });
      }
      this.setData({
        options: options
      });
    },
    notifyChangeSelectOption(){
      let option = this.getSelectedOption();
      if(!option||!option.length){
        let defaultOption=this.getDefaultOption();
        this.selectOption(defaultOption?.value);
        option = this.getSelectedOption();
      }
      var selectedOption = option?.map(item=>item.value);
      var eDetails = {
        selectedOption
      },
        eOptions = {};
      this.triggerEvent("change", eDetails, eOptions);
    },
    getSelectedOption() {
      let { options } = this.data;
      return options.filter((item, index) => item.selected);
    },
    getDefaultOption(){
      let { options } = this.data;
      return options.find((item, index) => !item.value);
    },
  }
});