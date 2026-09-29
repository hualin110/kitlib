import {
  GET,
  POST
} from './network.js';
import config from './config.js';
import city from './city.js';
const {
  compareVersion
} = require('./util.js');

const target = config.target;
//调用新版java post接口(临时)
const requestJavaPostApi = (params, url, header = {}) => {
  let version = config.version.slice(1);
  console.log("compareVersion(version,'6.1')", compareVersion(version, '6.1'));
  if (compareVersion(version, '6.1') > 0) {
    return POST(params, url, header);
  } else {
    return GET(params, url, header);
  }
};
//获取城市列表
const getCityList = (params) => GET(params, target + '/index/url', {
  version: config.version
});
const getCurApiUrl = (citycode) => {
  const code = citycode || config.nowCityCode;
  return new Promise((resolve, reject) => {
    if (!city.cityInfo.dataReady) {
      getCityList().then((res) => {
        if (res && res.data && res.data.ResultNo == 0 && res.data.Result) {
          city.setCityInfo(res.data.Result);
          let {
            apiurl,
            commonApiurl,
            userApiurl,
            newProApiurl
          } = city.codeGetApiUrl(code);
          config.url = apiurl;
          config.commonApiurl = commonApiurl;
          config.userApiurl = userApiurl;
          config.newProApiurl = newProApiurl;
          config.nowCityAcronym = city.codeGetAcronym(code);
          return resolve({
            url: config.url,
            acronym: config.nowCityAcronym,
            commonApiurl: config.commonApiurl,
            userApiurl: config.userApiurl,
            newProApiurl: config.newProApiurl
          });
        }
      });
    } else {
      let {
        apiurl,
        commonApiurl,
        userApiurl,
        newProApiurl
      } = city.codeGetApiUrl(code);
      config.url = apiurl;
      config.commonApiurl = commonApiurl;
      config.userApiurl = userApiurl;
      config.newProApiurl = newProApiurl;
      config.nowCityAcronym = city.codeGetAcronym(code);
      return resolve({
        url: config.url,
        acronym: config.nowCityAcronym,
        commonApiurl: config.commonApiurl,
        userApiurl: config.userApiurl,
        newProApiurl: config.newProApiurl
      });
    }
  });
}

//获取筛选区域板块列表
const getAreaSearchList = (params) => getCurApiUrl().then((json) => GET(params, json.url + 'GetAllGScopeRequest', {
  cityen: json.acronym,
  platform: config.platform
}));

//获取筛选地铁列表
const getSubwaySearchList = (params) => getCurApiUrl().then((json) => GET(params, json.url + 'GetRailLinesRequest', {
  cityen: json.acronym,
  platform: config.platform
}));

//获取筛选更多列表
const getMoreSearchList = (params) => getCurApiUrl().then((json) => GET(params, json.url + 'SearchDataRequest', {
  cityen: json.acronym,
  platform: config.platform
}));

//手机快捷登录
const quickLogin = (params) => getCurApiUrl().then((json) => {
  return POST(params, json.userApiurl + 'UserLogin2Request', {
    cityen: json.acronym,
    platform: config.platform
  });
});

//获取图形验证码
const getImageCode = (params) => {
  return new Promise((resolve, rejected) => {
    getCurApiUrl().then((json) => {
      return resolve(json.userApiurl + 'GetVerificationCodeRequest?key=' + params.key);
    });
  });
}

//获取经纪人详情
const getStaffRequest = (params) => getCurApiUrl().then((json) => GET(params, json.url + 'StaffRequest', {
  cityen: json.acronym,
  platform: config.platform
}));

//获取门店信息
const getStoreDetails = ({
  params,
  citycode
}) => getCurApiUrl(citycode).then((json) => requestJavaPostApi(params, json.url + 'SearchStoreRequest', {
  cityen: json.acronym,
  platform: config.platform,
  DeviceId: config.appNo
}));

//获取短信验证码
const getSmsCode = (params) => getCurApiUrl().then((json) => POST(params, json.userApiurl + 'Sms2Request', {
  cityen: json.acronym,
  platform: config.platform
}));

//微信手机号授权登录
const phoneNumberLogin = (params) => getCurApiUrl().then((json) => POST(params, json.userApiurl + 'WeChatGetPhoneRequest', {
  cityen: json.acronym,
  platform: config.platform
}));

//获取新房区域板块列表
const getNewHouseAreas = (params) => getCurApiUrl().then((json) => GET(params, json.newProApiurl + 'DistrictEstRequest', {
  cityen: json.acronym,
  platform: config.platform
}));

//获取新房地铁列表
const getNewHouseRailways = (params) => getCurApiUrl().then((json) => GET(params, json.newProApiurl + 'RailRequest', {
  cityen: json.acronym,
  platform: config.platform
}));


//获取小区区域列表
const getEstateAreaList = (params) => getCurApiUrl().then((json) => GET(params, json.url + 'GetRegionsRequest', {
  cityen: json.acronym,
  platform: config.platform
}));

//获取微信openid
const getWxOpenId = ({
  params,
  citycode
}) => getCurApiUrl(citycode).then((json) => POST(params, json.userApiurl + 'WeChatCardLoginRequest', {
  cityen: json.acronym,
  platform: config.platform,
  DeviceId: config.appNo
}));

//发送消息formid
const reportFormId = ({
  params,
  citycode
}) => getCurApiUrl(citycode).then((json) => POST(params, json.userApiurl + 'InsertFormIdRequest', {
  cityen: json.acronym,
  platform: config.platform,
  DeviceId: config.appNo
}));

//发送模版消息
const sendTemplateMsg = ({
  params,
  citycode
}) => getCurApiUrl(citycode).then((json) => POST(params, json.userApiurl + 'WeChatMessagePushRequest', {
  cityen: json.acronym,
  platform: config.platform,
  DeviceId: config.appNo
}));

//发送公众号消息
const sendUniformMsg = ({
  params,
  citycode
}) => getCurApiUrl(citycode).then((json) => POST(params, json.userApiurl + 'UniformMessagePushRequest', {
  cityen: json.acronym,
  platform: config.platform,
  DeviceId: config.appNo
}));

module.exports = {
  getAreaSearchList,
  getMoreSearchList,
  getSubwaySearchList,
  getStaffRequest,
  getStoreDetails,
  phoneNumberLogin,
  quickLogin,
  getImageCode,
  getSmsCode,
  getNewHouseAreas,
  getNewHouseRailways,
  getEstateAreaList,
  getWxOpenId,
  reportFormId,
  sendTemplateMsg,
  sendUniformMsg
}
