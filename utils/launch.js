// utils/launch.js
// 小程序启动参数工具：解析 launchOptions / scene / 扫码进入等场景。

var util = require('./util.js');

function resolveAppParams(options) {
  let { scene, path, query, shareTicket, referrerInfo } = options;
  let { id, staffno, source, esid, citycode } = query;
  return { id, staffno, source, citycode, path, scene, shareTicket, esid, referrerInfo };
}
function getLaunchParams(options) {
  return resolveAppParams(options || wx.getLaunchOptionsSync());
}

module.exports = {
  getLaunchParams
};