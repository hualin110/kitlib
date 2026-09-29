/**
 * kitlib 运行时配置
 *
 * 业务密钥不在此处硬编码，由使用方在 app.js 中注入：
 *
 *   App({
 *     globalData: {
 *       kitlibConfig: {
 *         target: 'https://your-api.example.com',
 *         mpappid: 'YOUR_MP_APPID',
 *         usDomain: 'https://your-passport.example.com/',
 *         // 可选覆盖默认值
 *         appNo: 'WeChat',
 *         version: 'v6',
 *         platform: 'wechat',
 *         sem: 'wechat',
 *         nowCityCode: '020',
 *         hmpl: ''
 *       }
 *     }
 *   });
 *
 * 内部 state（url / commonApiurl 等）由 utils/api.js 在拉取城市配置后回填，
 * 保留原 config.url = xxx 的可写语义。
 */

// 必填：使用方必须注入，缺失会在开发期 warn
const REQUIRED_KEYS = ['target'];

// 可选：有默认值，使用方可在注入中覆盖
const DEFAULTS = {
  version: 'v6',
  platform: 'wechat',
  appNo: 'WeChat',
  sem: 'wechat',
  nowCityCode: '020',
  hmpl: '',
  mpappid: '',
  usDomain: ''
};

// 库内部可变状态（由 utils/api.js 回填，使用方不可注入）
const RUNTIME_STATE = {
  url: '',
  commonApiurl: '',
  userApiurl: '',
  newProApiurl: '',
  nowCityAcronym: ''
};

let warned = false;
function getInjected() {
  try {
    const app = typeof getApp === 'function' ? getApp() : null;
    if (app && app.globalData && app.globalData.kitlibConfig) {
      return app.globalData.kitlibConfig;
    }
  } catch (e) {}
  return {};
}

function warnMissing(injected) {
  if (warned) return;
  const missing = REQUIRED_KEYS.filter(k => !injected[k]);
  if (missing.length && typeof console !== 'undefined') {
    warned = true;
    console.warn(
      '[kitlib] globalData.kitlibConfig 缺少必填项: ' + missing.join(', ') +
      '。请在使用方 app.js 的 globalData.kitlibConfig 中注入后再调用网络/登录相关接口。'
    );
  }
}

const exported = Object.assign({}, RUNTIME_STATE);

const ALL_KEYS = [
  ...REQUIRED_KEYS,
  ...Object.keys(DEFAULTS),
  ...Object.keys(RUNTIME_STATE)
];

ALL_KEYS.forEach(key => {
  Object.defineProperty(exported, key, {
    enumerable: true,
    configurable: true,
    get() {
      const injected = getInjected();
      if (injected[key] !== undefined && injected[key] !== null) {
        return injected[key];
      }
      if (REQUIRED_KEYS.indexOf(key) !== -1) {
        warnMissing(injected);
        return '';
      }
      if (Object.prototype.hasOwnProperty.call(RUNTIME_STATE, key)) {
        return RUNTIME_STATE[key];
      }
      return DEFAULTS[key];
    },
    set(v) {
      // 必填项不允许通过赋值覆盖注入源
      if (REQUIRED_KEYS.indexOf(key) !== -1) {
        if (typeof console !== 'undefined') {
          console.warn('[kitlib] ' + key + ' 应通过 globalData.kitlibConfig 注入，不要直接赋值');
        }
        return;
      }
      if (Object.prototype.hasOwnProperty.call(RUNTIME_STATE, key)) {
        RUNTIME_STATE[key] = v;
        return;
      }
      DEFAULTS[key] = v;
    }
  });
});

module.exports = exported;