import { t as defineBoot } from "./wrappers-BM0-QIt7.js";
import { n as useMDContentStore, t as saveSettings } from "./mdContent-BGEDno9j.js";
//#region src/boot/settings-storage.js
var settings_storage_default = defineBoot(({ store }) => {
	const mdContent = useMDContentStore(store);
	mdContent.$subscribe(() => saveSettings(mdContent.settings), { detached: true });
});
//#endregion
export { settings_storage_default as default };
