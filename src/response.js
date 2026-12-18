import { Console, done } from "@nsnanocat/util";
import { URL } from "@nsnanocat/url";
import database from "./function/database.mjs";
import setENV from "./function/setENV.mjs";
/***************** Processing *****************/
// 解构URL
const url = new URL($request.url);
Console.info(`url: ${url.toJSON()}`);
// 解析格式
const FORMAT = ($response.headers?.["Content-Type"] ?? $response.headers?.["content-type"])?.split(";")?.[0];
Console.info(`FORMAT: ${FORMAT}`);
(async () => {
	/**
	 * @type {{Settings: import('./types').Settings}}
	 */
	const { Settings, Configs } = setENV("iRingo", "TV", database);
	Console.logLevel = Settings.LogLevel;
	// 格式判断
	switch (FORMAT) {
		case "text/json":
		case "application/json": {
			const body = JSON.parse($response.body);
			// 主机判断
			switch (url.hostname) {
				case "uts-api.itunes.apple.com":
					// 路径判断
					switch (url.pathname) {
						case "/uts/v3/configurations": {
							// 不修改caller=wta的configurations数据
							const Caller = url.searchParams.get("caller");
							if (Caller !== "wta" && Array.isArray(body?.data?.applicationProps?.tabs)) {
								const Locale = ($request.headers?.["X-Apple-I-Locale"] ?? $request.headers?.["x-apple-i-locale"])?.split("_")?.[0] ?? "zh";
								Console.info(`Locale = ${Locale}`);
								Console.debug(`oTabs: ${JSON.stringify(body.data.applicationProps.tabs)}`);
								body.data.applicationProps.tabs = localizeTabs(body.data.applicationProps.tabs, Configs.i18n, Locale);
								Console.debug(`newTabs: ${JSON.stringify(body.data.applicationProps.tabs)}`);
								$response.body = JSON.stringify(body);
							}
							break;
						}
					}
					break;
			}
			break;
		}
	}
})()
	.catch(e => Console.error(e))
	.finally(() => done($response));

/***************** Function *****************/
/**
 * 本地化标签栏与子标签标题 / Localize tab and sub-tab titles.
 * @param {Object[]} tabs - 标签栏对象数组 / Tab objects.
 * @param {Object<string, Map>} i18n - 按类型索引的翻译表 / Title translations indexed by type.
 * @param {string} locale - 语言代码 / Language code.
 * @return {Object[]} 本地化后的标签栏对象数组 / Localized tab objects.
 */
function localizeTabs(tabs, i18n, locale) {
	return tabs.map(tab => {
		const newTab = { ...tab, title: i18n?.[tab?.type]?.get(locale) ?? tab?.title };
		if (Array.isArray(tab?.subTabs)) newTab.subTabs = tab.subTabs.map(subTab => ({ ...subTab, title: i18n?.[subTab?.type]?.get(locale) ?? subTab?.title }));
		return newTab;
	});
}
