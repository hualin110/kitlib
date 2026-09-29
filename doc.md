* # 微信小程序公共组件文档整理

* 表单
  * filter-panel：筛选面板容器组件（components）
    * 属性
      1. buttons：底部按钮列表，type：1取消 2确定 3重置，默认[{text:确定,type:2},{text:重置,type:3}]
      2. visible：是否显示面板，默认true
      3. category：组件类型（定义规则：项目简写_自定义标识，其中项目简写：找房小程序 wc，C管家 cm）
      4. mask：是否显示遮罩层，默认true
      5. maskClickClose：点击遮罩层是否关闭，默认true
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | mlattached | 面板挂载时触发，参数：无 |
      | mlsure | 点击确定按钮时触发，参数：无 |
      | mlreset | 点击重置按钮时触发，参数：无 |
      | mlcancel | 点击取消按钮时触发，参数：无 |
      | mlclose | 点击遮罩层时（仅maskClickClose为true时）触发，参数：无 |
    * 示例
    * ```
      <filter-panel category="" bindmlsure="" bindmlreset="">
        <pricegroup title="" options="{{options}}" bindchange=""></pricegroup>
      </filter-panel>
      ```
    * 效果
  * filter-panel：筛选面板业务模块（common，与上面的 UI 组件同名不同源）
    * 说明：在 components/filter-panel 的 UI 壳内自动拼装筛选项，传入 keywords 后由 models/filter 拉取筛选项数据（依赖网络），并用 query.filter（prefix+id 拼接，如 h1h2z11）回显已有筛选条件
    * 属性
      1. source：业务来源，默认 ershoufang，可选 xinfang/zufang/xiaoqu/school（见 utils/consts）
      2. keywords：筛选维度 id 数组，取值见 models/filterDict.js（如 Sell 总价、Room 户型、Direction 朝向、Fitment 装修）
      3. query：回显查询对象，支持 filter 字符串回显选中态
      4. buttons：底部按钮列表，默认[确定,重置]；为空数组时切换选项即时回调
      5. visible：是否显示面板，重新显示时恢复上次选中态
      6. category：组件类型（埋点分类）
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | mlsure | 点击确定按钮时触发，参数：selectedValue 各维度选中值数组，元素 {id, selectedLabel, selectedValue} |
      | mlreset | 点击重置按钮时触发，参数：selectedValue 重置后的选中值数组 |
      | mlclose | 点击遮罩层时触发，参数：无 |
    * 示例
    * ```
      <filter-panel source="ershoufang" keywords="{{['Sell','Room','Direction','Fitment']}}" query="{{query}}" visible="{{visible}}" category="wc_normal" bindmlsure="onSure" bindmlreset="onReset">
      </filter-panel>
      ```
    * 效果
  * filtergroup（单选）：更多单选按钮组
    * 属性：
      1. title：组件组标题
      2. selectValue：当前选中选项值
      3. options：组件菜单选项
         * id：选项id标识
         * label：选项标签名
         * value：选项值
         * selected：是否选中状态
         * icon：选项图标（可选）
         * img：图片（可选）
      4. custom：是否包含自定义
      5. min：自定义最小值，仅custom为true时有效
      6. max：自定义最大值，仅custom为true时有效
      7. unit：自定义显示单位，仅custom为true时有效
      8. category：组件类型，（定义规则：项目简写_自定义标识，其中项目简写：找房小程序 wc，C管家 cm）
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | change | 切换选项时触发，参数：selectedOption 选中的选项value值，String |
      | MinChange | 最小值改变时触发，参数：value 当前最小值，String |
      | MaxChange | 最大值改变时触发，参数：value 当前最大值，String |
    * 示例
    * ```
      <filtergroup category="" selectedValue="" title="" options="" bindMinChange="" bindMaxChange="" bindchange="" min="" max="" custom="true"></filtergroup>
      ```
    * 效果
  * multifiltergroup：更多多选按钮组
    * 属性：
      1. title：组件组标题
      2. selectValue：当前选中选项值
      3. options：组件菜单选项，同上
      4. category：组件类型
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | change | 切换选项时触发，参数：selectedOption 选中的选项value值数组，Array |
    * 示例
    * ```
      <multifiltergroup category="" selectedValue="" title="" options=""  bindchange=""></multifiltergroup>
      ```
    * 效果
  * ordergroup：排序组件
    * 属性：
      1. selectValue：当前选中选项值
      2. options：组件菜单选项，同上
      3. category：组件类型
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | change | 切换选项时触发，参数：selectedOption 选中的选项value值，String |
    * 示例
    * ```
      <ordergroup category="" selectedValue="" options="" bindchange=""></ordergroup>
      ```
    * 效果
  * pricegroup：筛选列表单选组件
    * 属性：
      1. selectValue：当前选中选项值
      2. options：组件菜单选项，同上
      3. category：组件类型
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | change | 切换选项时触发，参数：selectedOption 选中的选项value值，String |
    * 示例
    * ```
      <pricegroup category="" selectedValue="" options="" bindchange=""></pricegroup>
      ```
    * 效果
  * typegroup：筛选列表带复选框的多选按钮组件
    * 属性：
      1. selectValue：当前选中选项值
      2. options：组件菜单选项，同上
      3. category：组件类型
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | change | 切换选项时触发，参数：selectedOption 选中的选项value值数组，Array |
    * 示例
    * ```
      <typegroup category="" selectedValue="" options="" bindchange=""></typegroup>
      ```
    * 效果
  * select：下拉列表组件
    * 属性：
      1. selectValue：当前选中选项值
      2. options：组件菜单选项，同上
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | change | 切换选项时触发，参数：selectedOption 选中的选项value值，String |
    * 示例
    * ```
      <select options="" selectValue="" bindchange=""></select>
      ```
    * 效果
  * radiobutton：单选按钮
    * 属性
      1. type：组件类型
      2. selected：选中状态
      3. label：按钮文本
      4. selectedLabel：选中显示文本
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | select | 点击状态改变时触发，参数：selected 选中状态，Boolean |
    * 示例
    * ```
      <radiobutton type="" selected="" label="" selectedLabel="" bindselect=""></radiobutton>
      ```
    * 效果
* 媒体
  * webp：webp图片组件
    * 属性
      1. src：图片url
      2. mode：显示模式，同微信小程序image组件
      3. defaultImg：默认图片
      4. imgstyle：图片样式class
      5. width：图片宽度，单位px，仅pattern不为空时有效
      6. height：图片高度，单位px，仅pattern不为空时有效
      7. pattern：拼接模式，支持wxh_c（如：600x420_c）,wxh_w（如：600x420_w）,w_h（如：600_420）
      8. postfix：自定义后缀，可选
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | load | 图片加载完成时触发，参数：无 |
      | error | 图片加载失败时触发，参数：无 |
    * 示例
    * ```
      <webp model="aspectFill" imgstyle="" src=""  defaultImg=""></webp>
      ```
    * 效果
  * saveimage
    * 属性
    * 支持事件
    * 示例
    * 效果
* 导航
  * applink：打开app按钮组件
    * 属性
      1. mId：打开的app页面id
      2. citycode：城市编号
      3. target：打开app携带的参数
      4. data-index：gio圈选索引
      5. data-title：gio圈选名称
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | error | 打开app失败时触发，参数：errorMsg 错误信息，String |
    * 示例
    * ```
      <applink mId="" citycode="" target=""  binderror="errorHandler" data-index="" data-title="">
        <view>打开app</view>
      </applink>
      ```
    * 效果
  * link：自动识别url组件
    * 属性
      1. text：link标签内容
    * 支持事件
    * 示例
    * ```
      <link text="点击跳转链接https://www.baidu.com"></link>
      ```
    * 效果
  * tab：tab切换组件
    * 属性
      1. type：组件类型
      2. selectValue：选中tab选项
      3. options：tab菜单选项列表，同上
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | change | 切换选项时触发，参数：selectedOption 选中的选项value值，String |
    * 示例
    * ```
      <tab category="" options="{{options}}" bindchange="tabChange">
        <view wx:for="{{options}}" wx:key="value" slot="{{item.id}}">
        </view>
      </tab>
      ```
    * 效果
  * mynavigator：可圈选，带埋点的导航组件
    * 属性
      1. url：跳转链接
      2. open-type：跳转方式
      3. target：跳转目标（当前小程序或其他小程序打开）
      4. app-id：跳转方式为打开小程序时，跳转的小程序的appid
      5. path：跳转方式为打开小程序时，跳转的小程序的页面
      6. extra-data：跳转方式为打开小程序时，传递给跳转的小程序的参数
      7. version：跳转方式为打开小程序时，打开小程序的版本
      8. data-title：点击事件监测名称
      9. data-index：点击事件监测的索引
    * 支持事件
    * 示例
    * ```
      <mynavigator url="/pages/index/index" open-type="navigate" app-id="" path="" extra-data="" version="" target="" data-title="" data-index="">
          <view class='showText'>在新页面打开</view>
      </mynavigator>
      ```
    * 效果
* 界面
  * modal：自定义模态提示框组件
    * 属性
      1. buttons：弹框按钮
      2. title：弹框标题
      3. content:弹框内容
      4. mask：是否显示遮罩层
      5. maskClickClose：点击遮罩层是否关闭弹框
      6. type：样式类型（自定义值）
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | mlattached | 提示框显示时触发，参数：无 |
      | mlsure | 点击确定按钮时触发，参数：无 |
      | mlcancel | 点击取消按钮时触发，参数：无 |
      | mlclose | 点击关闭按钮或遮罩层时（仅在maskClickClose为true时）触发，参数：无 |
    * 示例
    * ```
      <modal bindmlattached='' bindmlsure='' bindmlcancel='' bindmlclose='' maskClickClose='{{false}}' title='' mask='{{true}}'>
      </modal>
      ```
    * 效果
  * actionsheet：底部弹出菜单
    * 属性
      1. type：横向或者纵向
      2. category：组件类型
      3. title：菜单标题
      4. options：菜单选项列表，同上
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | mlattached | 提示框显示时触发，参数：无 |
      | mlsure | 点击确定按钮时触发，参数：无 |
      | mlcancel | 点击取消按钮时触发，参数：无 |
      | mlclose | 点击关闭按钮或遮罩层时（仅在maskClickClose为true时）触发，参数：无 |
      | change | 切换选项时触发，参数：selectedOption 选中的选项value值，String |
    * 示例
    * ```
      <actionsheet title="" buttons="" options="" bindmlsure="sureHandler" bindmlcancel="cancelHandler" bindmlclose="closeHandler" bindchange="changeHandler" maskClickClose="{{true}}"></actionsheet>
      ```
  * responsive：iphoneX适配组件
    * 属性
    * 支持事件
    * 示例
    * 效果
  * droplist：展开折叠组件
    * 属性
      1. label：切换按钮文本
      2. icon：切换按钮图标（可选）
      3. selected：是否选中，支持自定义初始值
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | change | 展开或折叠时触发，参数：folded 当前展开折叠状态，Boolean |
    * 示例
    * ```
      <droplist label="" icon="" selected="" bindchange="">
        <view class="select-list">
        </view>
      </droplist>
      ```
    * 效果
* 功能
  * tel：拨打电话组件
    * 属性
      1. phone：拨打的电话号码
    * 支持事件
      | 事件名称 | 携带参数 |
      | :--- | :--- |
      | confirm | 点击呼叫时触发，参数：无 |
      | cancel | 点击取消时触发，参数：无 |
    * 示例
    * ```
      <tel phone="{{phone}}" bindconfirm="" bindcancel="">
        <view class="call">
        点击拨打电话功能
        </view>
      </tel>
      ```
    * 效果
  * authorize：微信授权组件
    * 属性
      1. scope：权限scope
      2. title：用户提示title
      3. desc：用户提示内容
    * 支持事件
      1. success：用户允许授权时触发，参数：暂无
      2. fail：用户拒绝授权时触发，参数：暂无
    * 示例
    * ```
      <authorize scope="" title="" desc="" bindsuccess="" bindfail="">
        <view>获取地理位置授权</view>
      </authorize>
      ```
* 其他
  * imagepicker:图片选择组件
    * 属性
      1. urls:可选图片url
      2. count:最大选择数
    * 支持事件
      1. success：保存成功，参数：暂无
      2. fail：保存失败，参数：暂无
      3. complete：保存完成，参数：暂无
  * copy：复制组件
    * content:复制内容数据（所需数据以键-值对形式提供，格式组件内处理）
    * 支持事件
      1. success：复制成功，参数：暂无
      2. fail：复制失败，参数：暂无
      3. complete：复制完成，参数：暂无
  * subscribe：消息订阅组件(common)
    * openid:复制内容数据（所需数据以键-值对形式提供，格式组件内处理）
    * appName:应用名称，以传入的值为准
    * templateIds:订阅消息模版id，可多个
    * 支持事件
      1. success：订阅成功，参数：暂无
      2. fail：订阅失败，参数：暂无
      3. complete：订阅完成，参数：暂无
    * 示例
    * ```
      <subscribe template-ids="{{['YOUR_TEMPLATE_ID']}}" openid="" app-name="WeChat_Card" >
        <view>订阅</view>
      </subscribe>
      ```
  * subscribe：消息订阅授权提示组件(components)
    * templateIds:订阅消息模版id，可多个
    * 支持事件
      1. success：订阅成功，参数：暂无
      2. fail：订阅失败，参数：暂无
      3. complete：订阅完成，参数：暂无
    * 示例
    * ```
      <subscribe template-ids="{{['YOUR_TEMPLATE_ID']}}">
        <view>订阅</view>
      </subscribe>
      ```
  * appcode：app二维码页面链接
    * citycode:城市
    * path:跳转小程序页面路径
    * url:跳转网页链接，仅path为空有效
    * open-type:跳转类型，同小程序navigator
    * 支持事件
      1. success：订阅成功，参数：暂无
      2. fail：订阅失败，参数：暂无
      3. complete：订阅完成，参数：暂无
    * 示例
    * ```
      <appcode citycode="022" url="https://your-domain.example.com/your-landing.html?param1=xxx"></appcode>
      ```
  * wxlogin：手机号授权登录组件
    * btnstyle：按钮样式
    * 支持事件
      1. success：获取手机号成功，参数：暂无
      2. fail：获取手机号失败，参数：暂无
    * 示例
    * ```
      <wxlogin>
        <button>微信授权登录</button>
      </wxlogin>
      ```
  * sharemenu：分享菜单组件
    * 属性
      1. items:菜单列表配置项
         * id：菜单项id标识
         * label：菜单项标签名
         * value：菜单项选项值，待定
         * icon：菜单项图标（可选）
         * extra：菜单项附加信息
            1. 分享：无
            2. 分享朋友圈：
              * citycode：城市编号
              * cityname：城市名
              * template_id：模版id
              * url：点击跳转地址url
              * title：标题
              * time：时间
              * remark：备注
      2. style: 菜单样式类型，默认default
    * 支持事件
      1. confirm：选择菜单项时触发，参数：暂无
      2. cancel：点击取消时触发，参数：暂无
      3. close：点击关闭按钮或遮罩层时，参数：暂无
    * 示例
    * ```
      <sharemenu items="" style="" bindconfirm="" bindcancel="" bindclose="">
        <button>分享</button>
      </sharemenu>
      ```