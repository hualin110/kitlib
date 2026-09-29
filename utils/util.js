const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()
  return [year, month, day].map(formatNumber).join('/') + ' ' + [hour, minute, second].map(formatNumber).join(':')
}

const dateFormat = (date, fmt) => {
  var o = {
    'M+': date.getMonth() + 1, //月份
    'd+': date.getDate(), //日
    'h+': date.getHours(), //小时
    'm+': date.getMinutes(), //分
    's+': date.getSeconds(), //秒
    'q+': Math.floor((date.getMonth() + 3) / 3), //季度
    'S': date.getMilliseconds() //毫秒
  };
  if (/(y+)/.test(fmt))
    fmt = fmt.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length));
  for (var k in o) {
    if (new RegExp('(' + k + ')').test(fmt))
      fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)));
  }
  return fmt;
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : '0' + n
}

const concatParam = (url, key, value) => {
  if (!url) {
    return;
  }
  if (url.indexOf("?") == -1) {
    return `${url}?${key}=${value}`
  } else {
    return `${url}&${key}=${value}`;
  }
}

const concatParams = (url, params) => {
  if (!url) {
    return;
  }
  if (!params) {
    return url;
  }
  let entries = Object.entries(params);
  for (let entry of entries) {
    url = concatParam(url, entry[0], entry[1]);
  }
  console.log("url:", url);
  return url;
}
//获取url参数
const getUrlParams = (url) => {
  if (!url || url.indexOf("?") == -1) {
    return;
  }
  var params = {};
  var search = url.substring(url.indexOf("?") + 1);
  var fragments = search.split("&");
  fragments.forEach(function(item, index) {
    let entrys = item.split("=");
    let key = entrys[0];
    let value = entrys[1] || '';
    params[key] = value;
  });
  return params;
}
//获取url地址
const getUrlAddress = (url) => {
  if (!url) {
    return;
  }
  var fragments = url.split("?");
  return fragments[0];
}
//合并query参数
const mergeQuerys = (q1, ...rest) => {
  q1 = q1 || {};
  rest.forEach(function(item, index) {
    Object.assign(q1, item);
  });
  return q1;
}
//生成search字符串
const createUrlSearch = (obj) => {
  var keys = Object.keys(obj);
  var frags = [];
  keys.forEach(function(key, index) {
    let value = obj[key];
    if (key && /\S/.test(value)) {
      var frag = key + "=" + obj[key];
      frags.push(frag);
    }
  });
  return "?" + frags.join("&");
}
/**
 * 生成全局唯一标识符
 * @param  {number} len   uuid的长度
 * @param  {number} radix 基数(二进制，十进制，十六进制等)
 * @return {string}       [description]
 */
function uuid(len, radix) {
  var chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
  var uuid = [],
    i;
  radix = radix || chars.length;
  if (len) {
    for (i = 0; i < len; i++) uuid[i] = chars[0 | Math.random() * radix];
  } else {
    var r;
    uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
    uuid[14] = '4';
    for (i = 0; i < 36; i++) {
      if (!uuid[i]) {
        r = 0 | Math.random() * 16;
        uuid[i] = chars[(i == 19) ? (r & 0x3) | 0x8 : r];
      }
    }
  }
  return uuid.join('');
}

function guid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    var r = Math.random() * 16 | 0,
      v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function extend() {
  if (arguments.length === 0) {
    return;
  }
  var obj = arguments[0];
  for (var i = 1, len = arguments.length; i < len; i++) {
    var other = arguments[i];
    for (var item in other) {
      obj[item] = other[item];
    }
  }
  return obj;
}

function tag(stringArr,...values){
  return arguments;
};

/**
 * 比较版本号  v1>v2 return 1  v1=v2 return 0  v1=v2 return -1
 * @param {string} v1 
 * @param {string} v2 
 */
function compareVersion(v1, v2) {
  v1 = v1.split('.');
  v2 = v2.split('.');
  const len = Math.max(v1.length, v2.length);
  while (v1.length < len) {
    v1.push('0');
  }
  while (v2.length < len) {
    v2.push('0');
  }
  for (let i = 0; i < len; i++) {
    const num1 = parseInt(v1[i]);
    const num2 = parseInt(v2[i]);
    if (num1 > num2) {
      return 1;
    } else if (num1 < num2) {
      return -1;
    }
  }
  return 0;
}

// 敏感字段集合（统一大小写，避免 API 不同命名造成遗漏）
const SENSITIVE_FIELDS = [
  'Phone', 'Mobile', 'Telephone',
  'Password', 'OldPassword', 'NewPassword',
  'VerificationCode', 'SmsCode', 'ImgCode', 'ImageCode',
  'Code',
  'UserToken', 'Token', 'AccessToken', 'WxLoginToken',
  'OpenId', 'UnionId', 'WeiXinUnionID',
  'encryptedData', 'iv', 'EncryptedData',
  'AppSecret', 'PrivateSecret'
];

// 深度拷贝并对指定字段做脱敏（仅用于日志，保留结构便于排查）
function mask(obj, extraFields = []) {
  if (obj === null || obj === undefined) return obj;
  if (typeof obj !== 'object') return obj;
  const fields = extraFields.length ? extraFields : SENSITIVE_FIELDS;
  const out = Array.isArray(obj) ? [] : {};
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (fields.indexOf(k) !== -1) {
      out[k] = (typeof v === 'string' && v.length) ? '***' : '[masked]';
    } else if (v && typeof v === 'object') {
      out[k] = mask(v, fields);
    } else {
      out[k] = v;
    }
  }
  return out;
}

module.exports = {
  formatTime: formatTime,
  compareVersion,
  getUrlParams,
  getUrlAddress,
  concatParam,
  concatParams,
  mergeQuerys,
  createUrlSearch,
  dateFormat,
  uuid,
  extend,
  guid,
  tag,
  mask
}