const prefixMap = [{
  id: "Sell",
  name: "总价",
  prefix: "e",
  multi:false,
  custom:false,
  maxipt: "",
  minipt:"",
},
{
  id: "Rent",
  name: "租金",
  prefix: "p",
  multi:false
},
{
  id: "Room",
  name: "户型",
  prefix: "h",
  multi:true
},
{
  id: "Direction",
  name: "朝向",
  prefix: "c",
  multi:true
},
{
  id: "Area",
  name: "面积",
  prefix: "m",
  multi:false
},
{
  id: "Floor",
  name: "楼层",
  prefix: "d",
  multi:true
},
{
  id: "Fitment",
  name: "装修",
  prefix: "z",
  multi:true
},
{
  id: "Property",
  name: "物业类型",
  prefix: "t",
  multi:true
},
{
  id: "HouseState",
  name: "房屋状态",
  prefix: "y",
  multi:true
},
{
  id: "SellOrderby",
  name: "排序",
  prefix: "u",
  multi:false
},
{
  id: "XiaoQuOrderBy",
  name: "排序",
  prefix: "u",
  multi:false
},
{
  id: "SellTag",
  name: "特色",
  prefix: "q",
  multi:true
},
{
  id: "Construction",
  name: "建筑年代",
  prefix: "o",
  multi:true
},
{
  id: "RentOrderby",
  name: "排序",
  prefix: "u",
  multi:false
},
{
  id: "RentTag",
  name: "特色",
  prefix: "q",
  multi:true
},
{
  id: "Rentype",
  name: "整租/合租",
  prefix: "i",
  multi:true
},
{
  id: "StaffSearchOrderby",
  name: "排序",
  prefix: "u",
  multi:false
},
{
  id: "NewHousePriceN",
  name: "均价",
  prefix: "p",
  multi:true
},
{
  id: "LatestNewPropFitment",
  name: "装修",
  prefix: "z",
  multi:true
},
{
  id: "NewHouseApartment",
  name: "房型",
  prefix: "h",
  multi:true
},
{
  id: "CircleLine",
  name: "环线",
  prefix: "n",
  multi:false
},
{
  id: "NewPropArea",
  name: "面积",
  prefix: "m",
  multi:true
},
{
  id: "NewPropSell",
  name: "总价",
  prefix: "e",
  multi:false
},
{
  id: "NewEstType",
  name: "物业类型",
  prefix: "t",
  multi:true
},
{
  id: "NewHouseLook",
  name: "特色",
  prefix: "q",
  multi:true

},
{
  id: "GY_NewHouseLook",
  name: "特色",
  prefix: "q",
  multi:true
},
{
  id: "NewHouseSalesStatus",
  name: "状态",
  prefix: "y",
  multi:false
},
{
  id: "NewPropOpDate",
  name: "开盘时间",
  prefix: "k",
  multi:true
},
{
  id: "Developer",
  name: "开发商",
  prefix: "j",
  multi:true
},
{
  id: "NewPropOrderBy",
  name: "排序",
  prefix: "u",
  multi:false

},
{
  id: "PropertyEstate",
  name: "物业类型",
  prefix: "t",
  multi:true
},
{
  id: "PropertyTag",
  name: "特色",
  prefix: "q",
  multi:true
},
{
  id: "EsfAvgPrice",
  name: "均价",
  prefix: "p",
  multi:true
},
{
  id: "RoomCountRanges",
  name: "租房户型",
  prefix: "h",
  multi:false
},
{
  id: "RentType",
  name: "租房方式",
  prefix: "i",
  multi:false
},
{
  id: "LeaseTerm",
  name: "租期",
  prefix: "v",
  multi:false
},
{
  id: "HRentRoom",
  name: "合租",
  prefix: "h",
  multi:true
},
{
  id: "ZRentRoom",
  name: "整租",
  prefix: "h",
  multi:true
},
{
  id: "SchoolType",
  name: "类型",
  prefix: "t",
  multi:false
},
{
  id: "SchoolLevel",
  name: "等级",
  prefix: "w",
  multi:false
},
{
  id: "SchoolTag",
  name: "特色",
  prefix: "q",
  multi:false
},
{
  id: "SchoolOrderBy",
  name: "排序",
  prefix: "u",
  multi:false
},
{
  id: "Sell_HZ",//豪宅二手房
  name: "总价",
  prefix: "e",
  multi:false
},
{
  id: "Rent_HZ",//豪宅租房
  name: "租金",
  prefix: "p",
  multi:false
},
{
  id: "NewPropSell_HZ",//豪宅新房
  name: "总价",
  prefix: "e",
  multi:false
},
{
  id: "NewHousePriceN_HZ",//豪宅新房
  name: "均价",
  prefix: "p",
  multi:true
},
{
  id: "Area_HZ",//豪宅二手房租房
  name: "面积",
  prefix: "m",
  multi:false
},
{
  id: "NewPropArea_HZ",//豪宅新房
  name: "面积",
  prefix: "m",
  multi:true
}];

function getFilterConfig(){
  return prefixMap;
}

function idGetFilter(id) {
  return prefixMap.find((item)=>item.id===id);
}

function idGetPrefix(id) {
  return prefixMap.find((item)=>item.id===id)?.prefix;
}

function prefixGetFilters(prefix) {
  return prefixMap.filter((item)=>item.prefix===prefix);
}

// function nameGetPrefix(name) {
//   return prefixMap.find((item)=>item.name===name)?.prefix;
// }

module.exports={
  // getFilterConfig,
  idGetFilter,
  prefixGetFilters,
  idGetPrefix,
}