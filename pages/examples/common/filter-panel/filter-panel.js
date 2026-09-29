// pages/examples/common/filter-panel/filter-panel.js
// 演示 common/filter-panel 业务模块：传入 source + keywords + query，
// 组件自动拉取筛选项并渲染，确定/重置时通过 mlsure / mlreset 回传选中值。
// 注意：筛选项依赖网络接口（models/filter -> utils/api），无网络时选项为空属正常现象。
const { MODULE_ERSHOUFANG } = require('./../../../../utils/consts');
const FORM_BTN_CANCEL = 1;
const FORM_BTN_SURE = 2;
const FORM_BTN_RESET = 3;

Page({
  data: {
    visible: true,
    // 业务来源：二手房（可选值见 utils/consts：MODULE_XINFANG / MODULE_ERSHOUFANG / MODULE_ZUFANG / MODULE_XIAOQU / MODULE_SCHOOL）
    source: MODULE_ERSHOUFANG,
    // 筛选维度：取值见 models/filterDict.js 的 id（Sell 总价 / Room 户型 / Direction 朝向 / Fitment 装修）
    keywords: ['Sell', 'Room', 'Direction', 'Fitment'],
    // 回显查询串（filter 格式为 prefix + id 拼接，如 'h1h2z11' 表示户型 1 室/2 室 + 装修 id 11）
    query: {
      filter: ''
    },
    result: [],
    resultType: '',
    item:{
      label: '更多',
      fieldId: ["Sell", "Area"],
      buttons:[{
        text: '确定',
        type: FORM_BTN_SURE
      }, {
        text: '重置',
        type: FORM_BTN_RESET
      }]
    }
  },

  togglePanel() {
    this.setData({
      visible: !this.data.visible
    });
  },

  onSure(e) {
    this.setData({
      result: (e.detail && e.detail.selectedValue) || [],
      resultType: '确定（mlsure）'
    });
  },

  onReset(e) {
    this.setData({
      result: (e.detail && e.detail.selectedValue) || [],
      resultType: '重置（mlreset）'
    });
  },
  onCloseTap(){
    this.setData({
      visible: false
    });
  }
})
