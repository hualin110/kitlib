# kitlib

微信小程序组件库 —— 沉淀可复用的 UI 组件与公共业务模块，供多个小程序复用。

## 特性

- **27+ UI 组件**：表单（radiobutton / select / droplist…）、媒体（webp / imagepicker / saveimage…）、导航（mynavigator / applink / link…）、界面（modal / actionsheet / tab…）、功能（copy / subscribe / tel…）
- **12+ 公共业务模块**：登录（wxlogin / verilogin / login）、二维码（qrcode）、分享菜单（sharemenu）、订阅消息（formreport）、筛选（filter / filtergroup…）等
- **四层架构**：`page → component / common module → model → api → network`，职责清晰
- **Behaviors 复用机制**：跨组件共享逻辑（checkbehavior / modalbehavior / radiobehavior / loginbehavior）

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/hualin110/kitlib.git
```

### 2. 在微信开发者工具中打开

1. 复制配置模板：`cp project.config.example.json project.config.json`
2. 打开微信开发者工具，选择「导入项目」，指向本仓库根目录
3. **务必把 `project.config.json` 中的 `appid` 改为你自己的小程序 appid**（填 `touristappid` 可用游客模式预览）
4. 点击「编译」即可在模拟器中预览组件示例

### 3. 配置运行时参数

kitlib 的网络/登录模块依赖运行时配置。请复制模板并填入你的参数：

```bash
cp utils/config.example.js utils/config.local.js
# 编辑 utils/config.local.js，填入你的 target / mpappid / usDomain 等
```

然后在使用方 `app.js` 中注入：

```js
var kitlibConfig = require('./utils/config.local.js');
App({
  globalData: {
    userInfo: null,
    kitlibConfig
  },
  onLaunch() { /* ... */ }
});
```

> `utils/config.local.js` 已被 `.gitignore` 排除，不会提交到仓库。

### 4. 在你的页面中使用组件

在页面 `*.json` 中注册组件：

```json
{
  "usingComponents": {
    "modal": "/components/modal/modal",
    "mynavigator": "/components/mynavigator/mynavigator"
  }
}
```

在 `*.wxml` 中使用：

```xml
<modal title="提示" content="确认删除？" buttons="{{buttons}}" bindmlsure="onSure" />
```

完整组件清单与 API 见 [doc.md](./doc.md)。

## 目录结构

```
kitlib/
├── app.js / app.json / app.wxss   # 演示工程入口（tabBar + 分包示例）
├── components/                    # 27 个 UI 组件
│   ├── *.behavior.js              # 跨组件复用 Behaviors
│   └── <name>/{name}.js/.json/.wxml/.wxss
├── common/                        # 12 个公共业务模块
│   └── <name>/...
├── models/                        # 纯数据转换层（API 响应 → 视图对象）
├── pages/
│   ├── index/                     # 组件分类入口
│   ├── common/                    # 公共模块入口
│   ├── wshare/                    # webview 分享中转页
│   └── examples/                  # 分包：组件 / 模块示例页
├── styles/                        # 全局样式
├── utils/                         # network / api / config / city / event 等工具
├── wxs/                           # WXML 内联脚本（纯函数）
└── doc.md / doc.html              # 组件文档
```

## 架构约定

| 层 | 目录 | 职责 |
|---|---|---|
| View | `pages/`、`components/` | 纯展示 |
| Business | `common/` | 自包含的小特性（登录、二维码、分享等） |
| Data | `models/`、`utils/api.js` | Model 为纯转换函数；api.js 是 HTTP 唯一入口 |
| Utility | `utils/` | 网络封装、事件总线、全局配置、埋点 |

**硬性约束**：

- Model 函数不发起网络请求
- 所有 HTTP 请求经 `utils/api.js` → `utils/network.js`
- `wxs/` 脚本保持纯函数，不能 `require` JS 模块
- 新组件 / 新公共模块必须注册到 `app.json > subPackages` 并配套示例页

## 贡献

欢迎 Issue / PR。提交前请：

1. 在微信开发者工具中编译通过（Cmd+B）
2. 新增组件 / 模块需同步更新 `doc.md` 与示例页
3. 不要提交 `utils/config.local.js`、`*.key`、`project.private.config.json`

## License

[Apache-2.0](./LICENSE)

## ⚠️ 使用须知

- 本库**不包含可直接调用的消息推送后端**。`models/message.js` 导出的 `pushTelephoneNotification` / `pushMessage` / `pushMessageToStaff` 是**参考实现**——演示了如何把微信订阅消息的字段拼装成 `api.sendTemplateMsg` 期望的 payload，但其中依赖的两个后端接口（订阅消息下发 `sendTemplateMsg`、按员工号查手机号 `getStaffRequest`）均指向使用方自有业务后端，需自行实现：
  - 在 `utils/config.js` 的 `target` 中配置你的消息推送网关；
  - 在使用方后端提供 `POST /api/sendTemplateMsg`、`GET /api/staff?StaffNo=xxx&Status=P` 两个端点（或在你的网关内做转发）；
  - `models/message.js > templateConfig` 中的 `YOUR_TEMPLATE_ID_*` 占位串需替换为你在微信公众平台后台申请的模板 ID；
  - 接入方式：在需要推送的页面引入该模块并自行调用，**不要依赖库自动触发**
- 首次使用请复制 `project.config.example.json` 为 `project.config.json`，并替换为你自己的 appid
- 示例页中的演示图片均来自公开占位图服务（picsum.photos），仅供演示
- `images/component@2x.png`、`images/modular@2x.png` 为**占位 tabBar 图标**（灰色简单图形，76×76 PNG），请用你自己的设计稿替换以适配品牌
- `utils/config.example.js` 提供配置模板，敏感参数请通过 `globalData.kitlibConfig` 注入
