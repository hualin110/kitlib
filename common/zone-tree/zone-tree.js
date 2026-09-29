// common/zone-tree/zone-tree.js
let filter = require('./../../models/filter');
const { TAB_AREA, TAB_RAILWAY, MODULE_ERSHOUFANG } = require('./../../utils/consts');
const { guid } = require('./../../utils/util');
var {
  ModalEvent
} = require('./../../utils/event.js');

const dataContentType = {
  REGION: 'Region',
  SUBWAY: 'Subway',
  OTHER: 'Other'
};
const FIELD_REGION = 'Region';
const FIELD_SCOPE = 'Scope';
const FIELD_RAILLINE = 'Railline';
const FIELD_RAILWAY = 'Railway';
const allTopMenuConfig = [{
  id: TAB_AREA,
  label: '区域',
  value: TAB_AREA,
  type: 'single',
  fieldname: 'TAB_Region',
  contentType: dataContentType.REGION,
  defaultSelectValue: [],
}, {
  id: TAB_RAILWAY,
  label: '地铁',
  value: TAB_RAILWAY,
  fieldname: 'TAB_Subway',
  type: 'single',
  contentType: dataContentType.SUBWAY,
  defaultSelectValue: [],
}];

const fieldConfig = [{
  fieldname: FIELD_REGION,
  searchIdsKey: 'regionid',
  searchNamesKey: 'region',
  defaultSelectValue: [],
  type: "single",
}, {
  fieldname: FIELD_SCOPE,
  searchIdsKey: 'scopeid',
  searchNamesKey: 'scope',
  defaultSelectValue: [],
  type: "multiple",
}, {
  fieldname: FIELD_RAILLINE,
  searchIdsKey: 'raillineid',
  searchNamesKey: 'railline',
  defaultSelectValue: [],
  type: "single",
}, {
  fieldname: FIELD_RAILWAY,
  searchIdsKey: 'railwayid',
  searchNamesKey: 'railway',
  defaultSelectValue: [],
  type: "multiple",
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
    contentTypes: {
      type: Array,
      value: []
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
    query: {
      type: Object,
      value: {}
    },
    category:{
      type:String,
      value:''
    },
    visible: {
      type: Boolean,
      value: true
    }
  },
  /**
   * 组件的初始数据
   */
  data: {
    treeData: {},
    _selectedValue: {}
  },
  options: {
    pureDataPattern: /^_/,
  },
  lifetimes: {
    ready() {
      let t = this;
      let { source, contentTypes, query } = this.data;
      Promise.all(contentTypes.map((contentType) => filter.getRegionsOrRailways(source, contentType).then((contents) => {
        console.log("ready",contentTypes,contents);
        let fieldName = contentType === dataContentType.SUBWAY ? FIELD_RAILLINE : FIELD_REGION;
        let subFieldName = contentType === dataContentType.SUBWAY ? FIELD_RAILWAY : FIELD_SCOPE;
        return t.appendDefaultItem(Object.assign({}, t.typeGetMenu(contentType), {
          children: contents.map((item) => {
            let { id, name, scopes, railways } = item;
            let children = scopes || railways;
            let baseConfig=this.fieldGetBaseConfig(fieldName);
            return t.appendDefaultItem(Object.assign(baseConfig,{
              id,
              label: name,
              value: id,
              children: children.map((dataItem) => {
                let baseConfig=this.fieldGetBaseConfig(subFieldName);
                return Object.assign(baseConfig, {
                  id: dataItem.id,
                  label: dataItem.name,
                  value: dataItem.id,
                });
              })
            }), subFieldName);
          })
        }), fieldName);
      }))).then((contents) => {
        if (contents && contents.length) {
          let treeData = {
            id: guid(),
            type: "single",//or multiple
            defaultSelectValue: [],
            label: "区域_地铁",
            value: "1",
            fieldname: "Area",
            children: contents
          };
          this.setData({
            treeData:t.resolveQuery(treeData, query),
            _selectedValue: t.getTreeSelectedValues(treeData)
          });
          this.notifyChangeEvent(ModalEvent.MODAL_SURE);
        }
      });
    }
  },
  observers: {
  },
  /**
   * 组件的方法列表
   */
  methods: {
    typeGetMenu(type) {
      let menuConfig = allTopMenuConfig.find((item) => item.contentType === type);
      return { ...menuConfig };
    },
    paramGetValues(param) {
      return param ? param.split("|") : [];
    },
    fieldGetBaseConfig(fieldname){
      let matchField=fieldConfig.find((fieldObj)=>fieldObj.fieldname===fieldname);
      if(matchField){
        let {fieldname,type,defaultSelectValue}=matchField;
        return {
          fieldname,
          type,
          defaultSelectValue:[...defaultSelectValue]
        };
      }
    },
    appendDefaultItem(treeObj, fieldname = '') {
      let { children } = treeObj || {};
      let defaultItem = {
        id: guid(),
        label: '不限',
        value: '',
        type: "single",
        fieldname
      };
      if (children && children.length) {
        children.unshift(defaultItem);
        treeObj.children = children;
      }
      return treeObj;
    },
    setDefaultValues(treeObj) {
      let selectedValue=fieldConfig.map((fieldObj)=>{
        let {fieldname,defaultSelectValue}=fieldObj;
        return {
          id:fieldname,
          selectedValue:[...defaultSelectValue],
          selectedLabel:[]
        }
      });
      return this.setTreeSelectedValue(treeObj,selectedValue);
    },
    fieldGetSelectedValues(selectedValues, field) {
      if (!selectedValues) return;
      let { fieldname, label, value, id, children } = selectedValues;
      let labels = [], values = [];
      if (fieldname === field) {
        labels.push(label);
        values.push(value);
      }
      if (children && children.length) {
        children.forEach((child) => {
          let { selectedLabel, selectedValue } = this.fieldGetSelectedValues(child, field);
          labels = labels.concat(selectedLabel);
          values = values.concat(selectedValue);
        })
      }
      return {
        id: field,
        selectedLabel: labels,
        selectedValue: values
      }
    },
    setTreeSelectedValue(treeObj, selectedValue) {
      if (!treeObj || !selectedValue) return;
      let { children } = treeObj;
      if (children && children.length) {
        let defaultSelectValue = children.reduce((arr, child) => {
          this.setTreeSelectedValue(child, selectedValue);
          if (this.checkChildSelected(child, selectedValue)) {
            arr.push(child.value);
          }
          return arr;
        }, []);
        if(!defaultSelectValue.length){
          defaultSelectValue.push(children[0].value);
        }
        treeObj.defaultSelectValue=defaultSelectValue;
      }
      return treeObj;
    },
    checkChildSelected(child, selectedValues) {
      if (!child || !selectedValues) return;
      return selectedValues.some((fieldObj) => {
        let { id, selectedLabel, selectedValue } = fieldObj;
        return id === child.fieldname && (selectedLabel.indexOf(child.label) !== -1 || selectedValue.indexOf(String(child.value)) !== -1);
      });
    },
    resolveQuery(treeObj, query) {
      let selectedValue = fieldConfig.map((fieldObj) => {
        let { fieldname, searchNamesKey, searchIdsKey } = fieldObj;
        let labels = this.paramGetValues(query[searchNamesKey]);
        let values = this.paramGetValues(query[searchIdsKey]);
        return {
          id: fieldname,
          selectedLabel: labels,
          selectedValue: values
        }
      });
      return this.setTreeSelectedValue(treeObj, selectedValue);
    },
    getTreeSelectedValues(treeObj) {
      let { id, fieldname, label, value, children, defaultSelectValue } = treeObj;
      if (!children || !children.length) {
        return {
          id, fieldname, label, value
        }
      } else {
        let selectChildren = children.filter((child) => defaultSelectValue.indexOf(child.value) != -1).map((child) => this.getTreeSelectedValues(child));
        return {
          id, fieldname, label, value,
          children: selectChildren
        }
      }
    },
    getSelectedValues() {
      let { _selectedValue } = this.data;
      let selectedValue = fieldConfig.map((fieldObj) => this.fieldGetSelectedValues(_selectedValue, fieldObj.fieldname));
      return selectedValue;
    },
    notifyChangeEvent(type) {
      let selectedValue = this.getSelectedValues();
      let myDetail = {
        selectedValue
      };
      let myOptions = { bubbles: true };
      this.triggerEvent(type, myDetail, myOptions);
    },
    treeChange(e) {
      console.log("zone-tree:treeChange:", e);
      let { selectedOption } = e.detail;
      this.setData({
        _selectedValue: selectedOption
      })
    },
    onResetTap(e) {
      console.log("zone-tree:onResetTap:", e);
      let { treeData } = this.data;
      let t=this;
      this.setData({
        treeData:t.setDefaultValues(treeData),
        _selectedValue: t.getTreeSelectedValues(treeData)
      })
      let { type } = e;
      let myDetail = {};
      let myOptions = { bubbles: true };
      this.triggerEvent(type, myDetail, myOptions)
    },
    onSureTap(e) {
      console.log("zone-tree:onSureTap:", e);
      let { type } = e;
      this.notifyChangeEvent(type);
    },
    onCloseTap(e) {
      let { type } = e;
      let myDetail = {};
      let myOptions = { bubbles: true };
      this.triggerEvent(type, myDetail, myOptions)
    },
  },
})