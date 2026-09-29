// pages/examples/tab/tab.js

var {
  PAGE_ERSHOUFANG_LIST,
  PAGE_XINFANG_LIST,
  PAGE_ZUFANG_LIST
} = require("././../../../../utils/consts.js");

Page({
  data: {
    tabData: {
      options: []
    },
    icontab: {
      options: []
    },
    backdrop: {
      options: []
    },
    houseList: [],
    esfList: [],
    zfList: [],
    showList: [
      { type: "ad" }, { type: "bjnewindex" }, { type:'sznewdetail' }, { type: "entrust" }, { type: "housetab" }, { type: "sourcelist" }, { type: "garrison" },{ type: "cycletime" }, { type: "overview" }, { type: "jingjiren" }, { type: "history" }, { type: "home"}, { type: "promote" },{ type: "sznewindex" },{ type: "szindex" },{ type: "sz-ad" },{ type: "sourcelistTy" },{ type: "historyTy" },{ type: "garrisonTy" },{ type: "sourcelistHk" },{ type: "historyHk" },{ type: "garrisonHk" },{type: "luxurioushouse"},{type:'sznewshop'}
    ]
  },

  onLoad: function (options) {
    let tabData = {
      options: [{
        id: PAGE_ERSHOUFANG_LIST,
        label: '二手房',
        value: '二手房',
        selected: true,
        contents: []
      }, {
        id: PAGE_XINFANG_LIST,
        label: '新房',
        value: '新房',
        selected: false,
        contents: []
      }, {
        id: PAGE_ZUFANG_LIST,
        label: '租房',
        value: '租房',
        selected: false,
        contents: []
      }]
    };

    let backdrop = {
      options: [{
        id: PAGE_ERSHOUFANG_LIST,
        label: 'VR讲房',
        value: 'VR讲房11',
        selected: true,
        contents: []
      }, {
        id: PAGE_ERSHOUFANG_LIST,
        label: '最近开盘',
        value: '最近开盘22',
        selected: false,
        contents: []
      }, {
        id: PAGE_ERSHOUFANG_LIST,
        label: '活动房',
        value: '活动房33',
        selected: false,
        contents: []
      }/* , {
        id: PAGE_ERSHOUFANG_LIST,
        label: '低价特卖房',
        value: '低价特卖房44',
        selected: false,
        contents: []
      } */]
    }

    let icontab = {
      options: [{
        id: PAGE_ERSHOUFANG_LIST,
        label: '公交',
        value: '公交',
        icon:"icon-gongjiao",
        selected: true,
        contents: []
      }, {
        id: PAGE_XINFANG_LIST,
        label: '地铁',
        value: '地铁',
        icon: "icon-ditie",
        selected: false,
        contents: []
      }, {
        id: PAGE_ZUFANG_LIST,
        label: '学校',
        value: '学校',
        icon: "icon-xuexiao",
        selected: false,
        contents: []
      }]
    };

    var houseList = [];
    var zfList = [];
    var esfList = [];
    for (let i = 0; i < 1; i++) {
      let obj = {
        img: "https://picsum.photos/id/1041/180/130",
        imgable: 1,
        key: "tjhx0009148416" + i,
        title: "二手房",
        name: "喜年广场",
        room: 0,
        hall: 0,
        size: 0.00,
        direction: "",
        totalPrice: 0,
        price: 0,
        rent: 0,
        type: "",
        railWayName: "",
        railLineName: "",
        distance: "",
        tags: [],
        video: false,
        scene: false
      };
      houseList.push(obj);
      let obj1 = {
        img: "https://picsum.photos/id/1041/180/130",
        imgable: 1,
        key: "tjhx0009148416" + i,
        title: "新房",
        name: "喜年广场",
        room: 0,
        hall: 0,
        size: 0.00,
        direction: "",
        totalPrice: 0,
        price: 0,
        rent: 0,
        type: "",
        railWayName: "",
        railLineName: "",
        distance: "",
        tags: [],
        video: false,
        scene: false
      };
      esfList.push(obj1);

      let obj2 = {
        img: "https://picsum.photos/id/1041/180/130",
        imgable: 1,
        key: "tjhx0009148416" + i,
        title: "租房",
        name: "喜年广场",
        room: 0,
        hall: 0,
        size: 0.00,
        direction: "",
        totalPrice: 0,
        price: 0,
        rent: 0,
        type: "",
        railWayName: "",
        railLineName: "",
        distance: "",
        tags: [],
        video: false,
        scene: false
      };
      zfList.push(obj2);
    }
    this.setData({
      tabData,
      icontab,
      backdrop,
      houseList,
      esfList: esfList,
      zfList: zfList,
    });
  },
  onShow: function () {

  },

})