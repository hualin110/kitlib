// pages/examples/actionsheet/actionsheet.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    data:{},
    actionShow:false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    let data={
      title:"请选择您要生成的海报样式",
      buttons: [{
        text: '取消',
        type: 1
      }],
      options:[
        {
          id:'1',
          value:'1',
          label:'类型1',
          img:'',
          title:'房源图（第一行左）',
          selected:true
        },{
          id: '2',
          value: '2',
          label: '类型2',
          img: '',
          title:'房源图（第一行左）'
        },{
          id: '3',
          value: '3',
          label: '类型3',
          img: '',
          title:'房源图（第一行左）'
        },{
          id: '4',
          value: '4',
          label: '类型4',
          img: '',
          title:'房源图（第一行左）'
        }
      ]
    }
    console.log("data:",data.options);
    this.setData({
      data
    });
  },
  sureHandler:function(e){
    console.log("e",e);
    this.setData({
      actionShow: false
    });
  },
  cancelHandler:function(e){
    console.log("e",e);
    this.setData({
      actionShow: false
    });
  },
  closeHandler:function(e){
    console.log("e",e);
    this.setData({
      actionShow: false
    });
  },
  closeHandler2:function(e){
    console.log("e",e);
    this.setData({
      actionShow2: false
    });
  },
  changeHandler:function(e){
    console.log("e", e);
    this.setData({
      actionShow: false,
      actionShow2:false
    });
  },
  showAction:function(e){
    this.setData({
      actionShow:true,
      actionShow2:false
    });
  },
  showAction2:function(e){
    this.setData({
      actionShow2:true,
      actionShow:false
    });
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})