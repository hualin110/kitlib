/**
 * kitlib 配置模板（提交到仓库，给使用方参考）
 *
 * 用法 A：在使用方 app.js 里直接 require 本文件
 *   const kitlibConfig = require('./utils/config.local.js');   // 复制为 local.js 再填值
 *   App({ globalData: { kitlibConfig } });
 *
 * 用法 B：在使用方 app.js 里直接展开
 *   App({
 *     globalData: {
 *       kitlibConfig: {
 *         target: 'https://your-api.example.com',
 *         mpappid: 'YOUR_MP_APPID',
 *         usDomain: 'https://your-passport.example.com/',
 *         ...
 *       }
 *     }
 *   });
 */
module.exports = {
  // ===== 必填 =====
  target: 'https://your-api.example.com',          // API base URL

  // ===== 强烈建议填入 =====
  mpappid: 'YOUR_MP_APPID',                        // 关联公众号 appid
  usDomain: 'https://your-passport.example.com/',  // passport 域名

  // ===== 可选（有默认值）=====
  // appNo: 'WeChat',
  // version: 'v6',
  // platform: 'wechat',
  // sem: 'wechat',
  // nowCityCode: '020',
  // hmpl: '',
};