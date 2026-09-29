// common/filter-panel/filter-panel.js
const filter = require("./../../models/filter");
const { idGetFilter } = require("./../../models/filterDict");
var {
  ModalEvent
} = require('./../../utils/event.js');
const {
  MODULE_XINFANG,
  MODULE_ERSHOUFANG,
  MODULE_ZUFANG,
  MODULE_XIAOQU,
  MODULE_SCHOOL,
} = require('./../../utils/consts');
// const FORM_BTN_CANCEL = 1;
// const FORM_BTN_SURE = 2;
// const FORM_BTN_RESET = 3;

/*const template={
  custom: false,
  defaultValue: "",
  id: "Sell",
  maxipt: "",
  minipt: "",
  multi: false,
  name: "总价",
};*/

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    source: {
      type: String,
      value: MODULE_ERSHOUFANG
    },
    buttons: {
      type: 'Array',
      value: [{
        text: '确定',
        type: 2
      }, {
        text: '重置',
        type: 3
      }],
    },
    keywords: {
      type: Array,
      value: []
    },
    query: {
      type: Object,
      value: {}
    },
    visible: {
      type: Boolean,
      value: true
    },
    category:{
      type:String,
      value:''
    }
  },
  options: {
    pureDataPattern: /^_/,
  },
  lifetimes: {
    ready() {
      let { keywords, query } = this.data;
      let baseConfig = this.keyGetBaseGroupConfig(keywords);
      this.setGroupOptions(baseConfig).then((groupConfig) => {
        let setQueryConfig = this.resolveQuery(groupConfig, query);
        // setData 不允许 undefined 值，非法数据直接跳过，防止白屏
        if (!Array.isArray(setQueryConfig)) return;
        this.setData({
          groupConfig: setQueryConfig
        });
        this.saveSelectedValue();
        this.notifyChangeEvent(ModalEvent.MODAL_SURE);
      });
    }
  },
  /**
   * 组件的初始数据
   */
  data: {
    groupConfig: [],
    _selectedValue:[]
  },
  observers:{
    "visible":function(newValue) {
      console.log("filter-panel:visible",newValue);
      let {_selectedValue}=this.data;
      let newVisible=newValue;
      if(newVisible){
        this.restoreSelectedValue(_selectedValue);
      }
    }
  },
  /**
   * 组件的方法列表
   */
  methods: {
    valuesGetLabels(group, values) {
      if (!group || !group.options) return;
      let { options } = group;
      return values.map((value) => options.find((option) => option.value === value)?.label);
    },
    keyGetBaseGroupConfig(keywords) {
      // 空.keywords 时返回空数组而非 undefined，保证调用链始终拿到合法数组
      if (!keywords || !keywords.length) return [];
      const baseConfig = {
        custom: false,
        defaultValue: "",
        id: "",
        maxipt: "",
        minipt: "",
        multi: false,
        name: "",
      };
      return keywords.map((keyword) => Object.assign({}, baseConfig, idGetFilter(keyword)));
    },
    setGroupOptions: function (baseConfig) {
      // 始终返回 Promise 且 resolve 数组，避免调用方 .then 抛 TypeError 或 setData undefined
      if (!baseConfig || !baseConfig.length) return Promise.resolve([]);
      return Promise.resolve(filter.getRegionsOrRailways()).then((filterMap) => {
        // 接口失败/无数据时降级为空选项组（保留标题渲染），而非返回 undefined
        return baseConfig.map((config) => {
          let matchItems = (filterMap && filterMap.size && filterMap.get(config.id)) || [];
          return Object.assign({}, config, {
            options: matchItems.map((obj) => Object.assign(obj, { selected: false }))
          });
        });
      });
    },
    selectGroupOptions(group, selectedValue) {
      if (!group) return;
      let { options } = group;
      if (options) {
        group.selectedValue = [...selectedValue];
        group.selectedLabel = this.valuesGetLabels(group, selectedValue);
        if (!selectedValue || !selectedValue.length) {
          options.forEach((option) => option.selected = false);
        } else {
          options.forEach((option) => {
            if (selectedValue.findIndex((val) => val === option.value) != -1) {
              option.selected = true;
            } else {
              option.selected = false
            }
          });
        }
      }
      return group;
    },
    setGroupData(id, group) {
      let { groupConfig } = this.data;
      let groupIndex = groupConfig.findIndex((item) => item.id === id);
      if (group) {
        this.setData({
          [`groupConfig[${groupIndex}]`]: group
        });
      }
    },
    setGroupValues(id, selectedValue) {
      let { groupConfig } = this.data;
      let group = groupConfig.find((item) => item.id === id);
      if (group) {
        this.selectGroupOptions(group, selectedValue);
        this.setGroupData(id, group);
      }
    },
    saveSelectedValue(){
      let selectedValue = this.getSelectedValues();
      this.setData({
        _selectedValue:selectedValue
      })
    },
    restoreSelectedValue(){
      let {_selectedValue,groupConfig}=this.data;
      groupConfig.forEach((group)=>{
        let {id}=group;
        let selectedValue=_selectedValue.find((selVal)=>selVal.id===id)?.selectedValue||[];
        this.selectGroupOptions(group, selectedValue);
        this.setGroupData(id, group);
      })
    },
    getSelectedValues() {
      let { groupConfig } = this.data;
      let selectedValue = groupConfig.map((group) => {
        let { id, selectedLabel, selectedValue } = group;
        return {
          id, selectedLabel, selectedValue
        };
      });
      return selectedValue;
    },
    resolveQuery(groupConfig, query) {
      console.log("groupConfig,query", groupConfig, query);
      let { filter, pmin, pmax, apmin, apmax, smin, smax } = query || {};
      // 无回显条件或配置缺失时原样返回，绝不能返回 undefined（会导致 setData 白屏）
      if (!filter || !Array.isArray(groupConfig)) return groupConfig || [];
      return groupConfig.map((group) => {
        let { prefix, options } = group;
        let regExp = new RegExp(`${prefix}(?<id>\\d+)`, 'g');
        let arr;
        let selectedValue = [];
        while ((arr = regExp.exec(filter)) !== null) {
          let { id } = arr.groups;
          let curVal = options.find((item) => item.id === parseInt(id))?.value;
          if (group.multi) {
            selectedValue.push(curVal);
          } else {
            selectedValue = [curVal];
          }
        }
        return this.selectGroupOptions(group, selectedValue);
      });
    },
    groupChange(e) {
      console.log("groupChange", e);
      let { id } = e.currentTarget.dataset;
      let { selectedOption } = e.detail;
      let { groupConfig, buttons } = this.data;
      let group = groupConfig.find((item) => item.id === id);
      let selectedValue = group.multi ? [...selectedOption] : [selectedOption];
      this.selectGroupOptions(group, selectedValue);
      this.setGroupData(id, group);
      if (!buttons || buttons.length <= 0) {
        this.saveSelectedValue();
        this.notifyChangeEvent(ModalEvent.MODAL_SURE);
      }
    },
    notifyChangeEvent(type) {
      let selectedValue = this.getSelectedValues();
      let myDetail = {
        selectedValue
      };
      let myOptions = { bubbles: true };
      this.triggerEvent(type, myDetail, myOptions);
    },
    onResetTap(e) {
      let { type } = e;
      let { groupConfig } = this.data;
      groupConfig.forEach((group) => this.selectGroupOptions(group, ['']));
      this.setData({
        groupConfig
      });
      this.notifyChangeEvent(type);
    },
    onSureTap(e) {
      let { type } = e;
      this.saveSelectedValue();
      this.notifyChangeEvent(type);
    },
    onCloseTap(e) {
      let { type } = e;
      let myDetail = {};
      let myOptions = { bubbles: true };
      this.triggerEvent(type, myDetail, myOptions)
    },
  }
})