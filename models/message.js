var api = require('./../utils/api.js');
var config = require('./../utils/config.js');

const SUBSCRIBE_MSG_NOTICE = 'notice'; //通知订阅消息类型
const SUBSCRIBE_MSG_TEL = 'telephone'; //手机号订阅消息类型
const SUBSCRIBE_MSG_VISIT = 'visit'; //浏览订阅消息类型
const SUBSCRIBE_MSG_SCORE = 'score'; //评分订阅消息类型
const SUBSCRIBE_MSG_REPORT = 'report'; //工作日报订阅消息类型

// 以下 id 为示例占位，kitlib 开源版不绑定任何具体小程序模板；
// 使用方请到微信公众平台后台 → 订阅消息 → 模板管理 获取并替换。
const templateConfig = [{
  type: SUBSCRIBE_MSG_NOTICE,
  id: 'YOUR_TEMPLATE_ID_NOTICE',
}, {
  type: SUBSCRIBE_MSG_TEL,
  id: 'YOUR_TEMPLATE_ID_TEL',
}, {
  type: SUBSCRIBE_MSG_VISIT,
  id: 'YOUR_TEMPLATE_ID_VISIT',
}, {
  type: SUBSCRIBE_MSG_SCORE,
  id: 'YOUR_TEMPLATE_ID_SCORE',
}, {
  type: SUBSCRIBE_MSG_REPORT,
  id: 'YOUR_TEMPLATE_ID_REPORT',
}];
/**
 * 批量获取模版id
 * @param  {array} types 订阅消息类型数组
 * @return {array} 订阅消息模版id数组
 */
function typesGetTemplateIds(types) {
  let templates = types.map((type) => typeGetTemplateId(type));
  return templates;
}
/**
 * 类型获取订阅消息模版id
 * @param  {string} type 订阅消息类型
 * @return {string} 订阅消息模版id
 */
function typeGetTemplateId(type) {
  let templates = templateConfig.filter((item, index) => item.type == type);
  if (templates && templates[0])
    return templates[0];
  console.warn('message: 未注册的订阅消息类型 ->', type);
  return {
    type,
    id: ''
  };
}

/**
 * 推送手机号通知消息
 * @param  {string} citycode 城市citycode
 * @param  {string} staffNo 推送经纪人
 * @param  {string} page 跳转页面url
 * @param  {string} nickName 客户微信昵称
 * @param  {string} time 发送时间，格式：2018-01-01 09:30:10
 * @param  {string} mobile 用户手机号
 * @return {promise} 消息推送接口返回体
 */
function pushTelephoneNotification(citycode, staffNo, page, nickName, time, mobile) {
  let template = typeGetTemplateId(SUBSCRIBE_MSG_TEL);
  let templateId = template ? template.id : '';
  let data = {
    time3: {
      value: time
    },
    thing4: {
      value: nickName
    },
    phone_number2: {
      value: mobile
    }
  };
  return pushMessageToStaff(citycode, staffNo, page, templateId, data);
}

function pushMessage(citycode, openid, telephone, page, templateId, data) {
  let appName = config.appNo;
  let params = {
    OpenId: openid,
    Phone: telephone,
    TmpId: templateId,
    AppName: appName,
    Page: page,
    Data: data
  };
  return api.sendTemplateMsg({
    citycode,
    params
  })
}

function pushMessageToStaff(citycode, staffNo, page, templateId, data) {
  if (!citycode || !staffNo) {
    return Promise.resolve();
  }
  return api.getStaffRequest({
    params: {
      StaffNo: staffNo,
      Status: 'P'
    },
    citycode
  }).then((res) => {
    if (res && res.data && res.data.ResultNo == 0 && res.data.Result) {
      let telephone = res.data.Result.Mobile;
      return pushMessage(citycode, '', telephone, page, templateId, data);
    }
  });
}

module.exports = {
  SUBSCRIBE_MSG_NOTICE,
  SUBSCRIBE_MSG_TEL,
  SUBSCRIBE_MSG_VISIT,
  SUBSCRIBE_MSG_SCORE,
  SUBSCRIBE_MSG_REPORT,
  typesGetTemplateIds,
  pushTelephoneNotification
};