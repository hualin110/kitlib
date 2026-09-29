module.exports = Behavior({
  properties: {
    options: {
      type: "array",
      value: [],
      observer: function () { }
    },
    custom: {
      type: Boolean,
      value: false,
      observer: function() {

      }
    },
    min: {
      type: String,
      value: "",
      observer: function() {}
    },
    max: {
      type: String,
      value: "",
      observer: function() {}
    },
    unit: {
      type: String,
      value: "",
      observer: function () { }
    }
  },
  data: {},
  attached: function () { },
  methods: {
    onItemTap: function (e) {
      console.log("onItemTap:", e);
      let selectedValue = e.currentTarget.dataset.value;
      this.changeSelectOption(selectedValue);
    },
    changeSelectOption(selectedValue) {
      this.selectOption(selectedValue);
      this.notifyChangeSelectOption();
    },
    selectOption(selectedValue) {
      let options = this.data.options;
      options.forEach(function (item, index) {
        if (item.value === selectedValue) {
          item.selected = true;
        } else {
          item.selected = false;
        }
      });
      this.setData({
        options: options
      });
    },
    getSelectedOption() {
      let { options } = this.data;
      return options.find((item, index) => item.selected);
    },
    getDefaultOption(){
      let { options } = this.data;
      return options.find((item, index) => !item.value);
    },
    notifyChangeSelectOption() {
      let option = this.getSelectedOption();
      if (!option) {
        let defaultOption=this.getDefaultOption();
        this.selectOption(defaultOption?.value);
        option = this.getSelectedOption();
      }
      let selectedOption = option?.value;
      let eDetails = {
        selectedOption
      },
        eOptions = {};
      this.triggerEvent("change", eDetails, eOptions);
    },
    onCunstomChange(e){
      console.log("onCunstomChange",e);
      const {min,max,options}=this.data;
      let selectedOption ='';
      if(!min&&!max){
        this.notifyChangeSelectOption();
      }else{
        let regExp=/[,|^|-]/;
        let separator=options.find((item)=>regExp.test(item.value))?.value.match(regExp)[0];
        selectedOption =[min||0,max||9999999].join(separator);
        this.selectOption();
        let eDetails = {
          selectedOption
        },
          eOptions = {};
        this.triggerEvent("change", eDetails, eOptions);
      }
    }
  },
  ready: function () {
    this.notifyChangeSelectOption();
  }
});