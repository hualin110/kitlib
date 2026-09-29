const api = require('./../utils/api.js');
const city = require('./../utils/city.js');
const config = require('./../utils/config.js');
var {
  mask
} = require('./../utils/util.js');

function getLoginStaffInfo(staffno){
  return new Promise((resolve,rejected)=>{
    city.getSelectCity().then((res) => {
      if (res&&res.data) {
        let cityCode = res.data.citycode;
        let cityName = res.data.cityName;
        let user = Object.assign({}, {
          staffCityCode: cityCode,
          staffCityName: cityName
        });
        getStaffInfo(staffno, user.staffCityCode).then((staffRes) => {
          if (staffRes) {
            user = Object.assign(user, staffRes,{
              staffInfoVersion: config.curStaffInfoVersion
            });
            // staff 对象可能含手机号，统一脱敏后打印
            console.log("user:", mask(user));
            return resolve(user);
          } else {
            console.log("获取本地经纪人信息失败！");
            return resolve({});
          }
        });
      }else{
        return resolve({});
      }
    });
  });
}

function getStaffInfo(staffno,citycode){
  let params={
    StaffNo:staffno,
    Sem:config.sem,
    Hmpl: config.hmpl,
  };
  return new Promise((resolve,rejected)=>{
    api.getStaffRequest({
      params,
      citycode
    }).then((res) => {
      if (res && res.data && res.data.ResultNo == 0 && res.data.Result) {
        let staffData = res.data.Result;
        let staffInfo = {
          staffID: staffData.StaffID,
          staffName: staffData.CnName,
          storeID: staffData.StoreID,
          storeName: staffData.StoreName
        };
        if (staffInfo.storeID && api.getStoreDetails) {
          api.getStoreDetails({
            params: {
              StoreID: staffInfo.storeID
            },
            citycode: config.nowCityCode
          }).then((storeRes) => {
            if (storeRes && storeRes.data && storeRes.data.ResultNo == 0 && storeRes.data.Result && storeRes.data.Result.length > 0) {
              let storeData = storeRes.data.Result[0];
              staffInfo.regionId = storeData.RegionId;
              staffInfo.scopeId = storeData.GscopeId;
              return resolve(staffInfo);
            }
          });
        } else {
          return resolve(staffInfo);
        }
      }else{
        return resolve({});
      }
    });
  });
}

module.exports={
  getLoginStaffInfo
}