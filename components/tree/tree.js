// components/tree/tree.js
const { guid } = require('./../../utils/util');
/*const items = [{
  id: "1",
  pid: "",
  fieldname: "组别1",
  type: "single",//or multiple
  selectValue: [],
  defaultSelectValue: [],
  selected: false,
  label: "",
  value: "",
  children: [{
    id: "1",
    pid: "",
    fieldname: "字段1",
    children: [],
    type: "single",//or multiple
    selectValue: [],
    defaultSelectValue: [],
    selected: false,
    label: "",
    value: "",
  }, {
    id: "2",
    pid: "",
    fieldname: "字段2",
    children: [],
    type: "single",//or multiple
    selectValue: [],
    defaultSelectValue: [],
    selected: false,
    label: "",
    value: "",
  }]
}]*/

function transformTreeData(showData, treeData) {
  let { children } = treeData;
  if (children && children.length > 0) {
    showData = showData || [];
    showData.push(treeData);
    let selectItem = children.find((item) => item.selected);
    if (selectItem?.children?.length) {
      transformTreeData(showData, selectItem);
    }
  }
}

function getTreeElementData(child) {
  if (!child) return;
  let { id, uid, fieldname, children, type, defaultSelectValue, label, value } = child;
  let pid = pid || guid();
  uid = uid || guid();//唯一id
  children = children || [];
  defaultSelectValue = defaultSelectValue || [];
  let childrenCopy = children.map((child) => {
    let { value } = child;
    return Object.assign(getTreeElementData(child), {
      pid: uid,
      selected: defaultSelectValue.some((val) => val === value)
    })
  });
  return {
    id,
    pid,
    uid,
    fieldname,
    children: childrenCopy,
    type,
    label,
    value,
    selectValue: [...defaultSelectValue],
    defaultSelectValue: [...defaultSelectValue]
  };
}

function selectElement(treeEl, pid, uid, selected) {
  let parentEl = findElement(treeEl, pid);
  console.log("treeEl,pid, uid, selected", uid, selected, parentEl);
  if (parentEl) {
    let { selectValue, children, type } = parentEl;
    if (children.findIndex((child) => child.uid === uid) !== -1) {
      let targetChild = children.find((child) => child.uid === uid);
      console.log("targetChild:",targetChild);
      children.forEach((child) => {
        if (type === 'single' || targetChild.type === 'single') {
          if (child.uid === uid && child.selected != selected) {
            child.selected = selected;
            if (child.selected) {
              selectValue = [child.value];
              parentEl.selectValue = selectValue;
            } else {
              resetSelectElement(child);
            }
          } else if (child.uid !== uid && selected) {
            if (child.selected) {
              resetSelectElement(child);
            }
            child.selected = false;
          }
        } else if (type === 'multiple') {
          if (child.uid === uid && child.selected != selected) {
            child.selected = selected;
            if (child.selected) {
              selectValue.push(child.value);
              parentEl.selectValue = selectValue;
            } else {
              selectValue.splice(selectValue.findIndex((selVal) => selVal === child.value), 1);
              resetSelectElement(child);
            }
          }
        }
      });
    } else {
      children.forEach((child) => {
        selectElement(child);
      });
    }
  }
}

function getSelectedElements(treeEl) {
  if (!treeEl) return;
  console.log("treeEltreeEl:", treeEl);
  let { children, id, fieldname, label, value } = treeEl;
  if (!children || !children.length) {
    return {
      id, fieldname, label, value
    };
  } else {
    let selectedChildren = children.filter((child) => child.selected).map(child => getSelectedElements(child));
    return {
      id, fieldname, label, value,
      children: selectedChildren
    }
  }
}

function findElement(treeEl, uid) {
  if (treeEl.uid === uid) {
    return treeEl;
  }
  let { children } = treeEl, matchChild;
  children = children || [];
  for (let child of children) {
    matchChild = findElement(child, uid);
    if (matchChild) {
      return matchChild;
    }
  }
}

function resetSelectElement(treeEl) {
  let { defaultSelectValue, children } = treeEl;
  if (defaultSelectValue) {
    treeEl.selectValue = [...defaultSelectValue];
  }
  if (children && children.length) {
    children.forEach((child) => {
      let { value } = child;
      child.selected = defaultSelectValue.some((val) => val === value);
      resetSelectElement(child);
    });
  }
}

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    navMode: {
      type: String,
      value: 'widthfix'
    },
    maxHeight:{
      type:String,
      value:''
    },
    treeData: {
      type: Object,
      value: {}
    },
    category:{
      type:String,
      value:''
    }
  },
  options: {
    pureDataPattern: /^_/
  },
  data: {
    _showTree: {}
  },
  lifetimes: {
    ready() {
      let { treeData } = this.data;
      let showTree = getTreeElementData(treeData);
      // console.log("showTree:", showTree);
      this.setData({
        _showTree: showTree
      });
    }
  },
  observers: {
    'treeData': function (newData) {
      let showTree = getTreeElementData(newData);
      console.log("showTree:", showTree);
      this.setData({
        _showTree: showTree
      });
    },
    '_showTree': function (newTree) {
      console.log("_showTree_showTree_showTree");
      let showData = [];
      transformTreeData(showData, newTree);
      this.setData({
        showTreeData: showData
      });
    }
  },
  /**
   * 组件的初始数据
   */
  data: {
    showTreeData: []
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onTapItem(e) {
      let { item, parent } = e.currentTarget.dataset;
      let { uid, pid, selected } = item;
      let { _showTree } = this.data;
      let groupType = parent.type;
      let itemType=item.type;
      if (groupType === 'single'||itemType==='single') {
        selectElement(_showTree, pid, uid, true);
      } else {
        selectElement(_showTree, pid, uid, !selected);
      }
      let selectedOption = getSelectedElements(_showTree);
      let myDetail = { selectedOption };
      let myOptions = {};
      this.triggerEvent('change', myDetail, myOptions);
      this.setData({
        _showTree
      })
    },
  }
})