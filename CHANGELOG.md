### ‼️ Breaking Changes
  * 仅保留「app 内翻译」功能：按客户端语言翻译 TV app 的标签栏与栏目入口标题。
  * 移除混合区域/转区、标签栏增删定制、第三方 App 关联、绕过 SSL 证书固定校验（DualSubs 双语字幕）及其设置项。
  * 移除请求脚本与播放域名 Rewrite 规则，MITM 主机名精简为 `uts-api.itunes.apple.com`；仅 `/uts/v3/configurations` 响应会被改写。
  * 设置项仅保留 `LogLevel`，`ThirdParty`、`isWorkaroundSSLPinning` 不再可用。

### 🔄 Other Changes
  * 翻译现作用于原站返回的标签栏与子标签，不再仅作用于注入的标签页；未适配语言保留原标题。
