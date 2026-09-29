// components/actionsheet/actionsheet.js
var modalbehavior=require('./../modalbehavior.js');
var radiobehavior = require("./../radiobehavior");
Component({
  /**
   * 组件的属性列表
   */
  behaviors: [modalbehavior,radiobehavior],
  properties: {
    type:{
      type:String,
      value:'horizontal',
      observer: function (newVal, oldVal){

      }
    },
    category:{
      type:String,
      value:'default',
      observer: function (newVal, oldVal){

      }
    },
    demoStyle:{
      type:String,
      value:'default',
      observer: function (newVal, oldVal){
        
      }
    },
    seat:{
      type:Number,
      value:0,
      observer: function (newVal, oldVal){
        
      }
    },
    mode:{
      type:String,
      value:'scaleToFill',
      observer: function (newVal, oldVal){
        
      }
    },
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
    sureHandler: function (e) {
      
    }
  }
})
