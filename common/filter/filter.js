// common/filter/filter.js
const filterResults = [{
  id: '',
  label: '',
  defaultLabel: '',
  value: [],
  type: '',
  selected: false
}];
const {
  AREA_SELECT,
  PRICE_SELECT,
  RENT_SELECT,
  TYPE_SELECT,
  MORE_SELECT,
  ORDER_SELECT,
  EXPERT_SELECT,
} = require('./../../utils/consts');
const { MODULE_ERSHOUFANG } = require('./../../utils/consts');

const filterResult = [{
  id: AREA_SELECT,
  label: '区域',
  defaultLabel: '区域',
  value: '',
  selected: true,
  fieldId: ["Region", "Subway"]
}, {
  id: PRICE_SELECT,
  label: '总价',
  defaultLabel: '总价',
  value: '',
  selected: false,
  fieldId: ["Sell"]
}, {
  id: RENT_SELECT,
  label: '租金',
  defaultLabel: '租金',
  value: '',
  selected: false,
  fieldId: ["Sell"]
}, {
  id: TYPE_SELECT,
  label: '户型',
  defaultLabel: '户型',
  value: '',
  selected: false,
  fieldId: ["Room"]
}, {
  id: MORE_SELECT,
  label: '更多',
  defaultLabel: '更多',
  value: '',
  selected: false,
  fieldId: ["Sell", "Room"]
}, {
  id: ORDER_SELECT,
  label: '排序',
  defaultLabel: '排序',
  value: '',
  selected: false,
  fieldId: ["SellOrderby"]
}, {
  id: EXPERT_SELECT,
  label: '筛选',
  defaultLabel: '筛选',
  value: '',
  selected: false,
  fieldId: ["SellOrderby"]
}];

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    source: {
      type: String,
      value: MODULE_ERSHOUFANG
    },
    query: {
      type: Object,
      value: {}
    },
    config: {
      type: Array,
      value: []
    },
    category:{
      type:String,
      value:''
    }
  },
  options: {
    pureDataPattern: /^_/,
  },
  /**
   * 组件的初始数据
   */
  data: {
    filterConfig: [],
    _selectedValue:[]
  },
  lifetimes: {
    ready() {
      let { config } = this.data;
      let filterConfig = this.getInitConfig(config);
      this.setData({
        filterConfig
      })
    }
  },
  observers: {
  },
  /**
   * 组件的方法列表
   */
  methods: {
    labelGetID(label) {
      return filterResult.find((result) => result.label === label)?.id;
    },
    getInitConfig(config) {
      if (!config || !config.length) return;
      return config.map((item) => {
        const id = this.labelGetID(item.label);
        return {
          id,
          label: item.label,
          defaultLabel: item.label,
          value: '',
          selected: false,
          fieldId: item.fieldId,
          buttons:item.buttons
        };
      });
    },
    onTabChange(e) {
      console.log("onTabChange", e);
      let { id, label, selected } = e.detail;
      this.closeSelectedFilter();
      this.setFilterConfig(id, {
        selected
      })
    },
    setFilterConfig(id, newVal) {
      let { filterConfig } = this.data;
      let selectIndex = filterConfig.findIndex((item) => item.id === id);
      let matchItem = filterConfig.find((item) => item.id === id);
      if (selectIndex != -1) {
        this.setData({
          [`filterConfig[${selectIndex}]`]: Object.assign(matchItem, newVal)
        })
      }
    },
    closeSelectedFilter() {
      let { filterConfig } = this.data;
      let selectIndex = filterConfig.findIndex((item) => item.selected);
      if (selectIndex != -1) {
        this.setData({
          [`filterConfig[${selectIndex}].selected`]: false
        })
      }
    },
    getAreaResultValues(selectedValue) {
      if (!selectedValue || !selectedValue.length) return;
      let selectedObj = selectedValue.reduce((prev, val) => {
        let key = val.id;
        let { id, ...values } = val;
        return Object.assign(prev, {
          [key]: values
        });
      }, {});
      let scopeLabel = selectedObj['Scope']?.selectedValue?.some(val => !!val) ? selectedObj['Scope']?.selectedLabel : '';
      let regionLabel = selectedObj['Region']?.selectedValue?.some(val => !!val) ? selectedObj['Region']?.selectedLabel : '';
      let raillineLabel = selectedObj['Railline']?.selectedValue?.some(val => !!val) ? selectedObj['Railline']?.selectedLabel : '';
      let railwayLabel = selectedObj['Railway']?.selectedValue?.some(val => !!val) ? selectedObj['Railway']?.selectedLabel : '';
      let areaLabel = scopeLabel || regionLabel;
      let subwayLabel = railwayLabel || raillineLabel;
      let defaultLabel = "";
      if (selectedValue.some((value) => value?.selectedValue?.length > 0)) {
        let selectFilter = selectedValue.find((value) => value?.selectedValue?.length > 0)?.id;
        let selectDefaultLabel = ['Region', 'Scope'].indexOf(selectFilter) != -1 ? "区域" : ['Railline', 'Railway'].indexOf(selectFilter) != -1 ? "地铁" : "";
        defaultLabel = selectDefaultLabel;
      }
      let resultLabel = areaLabel || subwayLabel || defaultLabel;
      return resultLabel;
    },
    updateSelectedValue(selectedValue){
      const { _selectedValue } = this.data;
      // 注意：_selectedValue 是 pureData，深层变更必须原地 mutate，setData 才能监听到
      selectedValue.forEach((newVal) => {
        const exist = _selectedValue.find((val) => val.id === newVal.id);
        if (exist) {
          Object.assign(exist, newVal);
        } else {
          _selectedValue.push(newVal);
        }
      });
      this.setData({ _selectedValue });
    },
    onResetTap(e) {
      console.log("filter:onResetTap:e", e);
    },
    getSelectedValues(){
      let {_selectedValue}=this.data;
      return _selectedValue;
    },
    notifyChangeEvent(type) {
      let selectedValue = this.getSelectedValues();
      let myDetail = {
        selectedValue
      };
      let myOptions = { bubbles: true };
      this.triggerEvent(type, myDetail, myOptions);
    },
    onSureTap(e) {
      console.log("filter:onSureTap:e", e);
      let { selectedValue } = e.detail;
      let { filterConfig} = this.data;
      let { id } = e.target.dataset;
      let {type}=e;
      if (id === AREA_SELECT) {
        let areaSelectLabel = this.getAreaResultValues(selectedValue);
        this.setFilterConfig(id, {
          value: areaSelectLabel,
          selected: false
        })
      } else {
        let changeFilter = filterConfig.find((item) => item.id === id);
        let { fieldId, defaultLabel } = changeFilter;
        if (fieldId && fieldId.length <= 1) {
          let changeSelectVal = selectedValue.find((item) => item.id === fieldId[0]);
          let { selectedLabel } = changeSelectVal;
          let selectedValues = changeSelectVal.selectedValue;
          if (selectedValues.find(val => !!val)) {
            this.setFilterConfig(id, {
              value: selectedLabel,
              selected: false
            })
          } else {
            this.setFilterConfig(id, {
              value: '',
              selected: false
            })
          }
        } else {
          if (selectedValue.some((value) => value.selectedValue.some(val => !!val))) {
            this.setFilterConfig(id, {
              value: defaultLabel,
              selected: false
            })
          } else {
            this.setFilterConfig(id, {
              value: '',
              selected: false
            })
          }
        }
      }
      this.updateSelectedValue(selectedValue);
      this.notifyChangeEvent(type);
    },
    onCloseTap(e) {
      console.log("filter:onCloseTap:e", e);
      let { filterConfig } = this.data;
      let selectIndex = filterConfig.findIndex((item) => item.selected);
      if (selectIndex != -1) {
        this.setData({
          [`filterConfig[${selectIndex}].selected`]: false
        })
      }
    },
  }
})