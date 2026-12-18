#  iRingo: 📺 TV app

自定义「TV app」标签栏与栏目入口的翻译。

## 功能

- 按客户端语言（`X-Apple-I-Locale`）翻译 `/uts/v3/configurations` 返回的底部标签栏与子标签标题。
- 内置简体中文、繁体中文、英语译名；未适配的语言保留原标题。
- 不修改地区、内容、播放地址或第三方集成。

## 参数

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `LogLevel` | `WARN` | 日志等级：`OFF` / `ERROR` / `WARN` / `INFO` / `DEBUG` / `ALL` |

## 使用

启用模块并开启 `uts-api.itunes.apple.com` 的 HTTPS 解密（MITM），完全退出并重新打开 TV app。
