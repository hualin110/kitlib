// components/range/range.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    unit:{
      type:String,
      value:''
    },
    min:{
      type:String,
      value:''
    },
    max:{
      type:String,
      value:''
    },
    category:{
      type:String,
      value:''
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
    onMinChange:function(e){
      let {min,max}=this.data;
      if(!this.checkPriceValid()){
        wx.showToast({
          title: '最小值不能大于最大值',
        })
      }else{
        let eDetails={
          min,max
        };
        let eOptions={};
        this.triggerEvent('change',eDetails,eOptions)
      }
    },
    onMaxChange:function(e){
      let {min,max}=this.data;
      if(!this.checkPriceValid()){
        wx.showToast({
          title: '最大值不能小于最小值',
        })
      }else{
        let eDetails={
          min,max
        };
        let eOptions={};
        this.triggerEvent('change',eDetails,eOptions)
      }
    },
    checkPriceValid(){
      let {min,max}=this.data;
      return parseInt(max||99999999)>=parseInt(min||0);
    }
  },
  observers:{
  }
})
