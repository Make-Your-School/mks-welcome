import { n as defineStore } from "./pinia-Bjebch6C.js";
import { a as mksContent_default, n as URL_STYLE_TEIL, t as URL_STYLE_PART } from "./partAlias-DiIAa59U.js";
import { t as Plugin } from "./LocalStorage-Dui5B8w9.js";
import { t as about_default } from "./about-BYF5J3W4.js";
//#region src/stores/mdContent.js
var sort_materialtype = (entries) => {
	let materialtype_controller = entries.filter(([, obj]) => obj.meta.material_type == "controller");
	let materialtype_input = entries.filter(([, obj]) => obj.meta.material_type == "input");
	let materialtype_output = entries.filter(([, obj]) => obj.meta.material_type == "output");
	let materialtype_rest = entries.filter(([, obj]) => ![
		"controller",
		"input",
		"output"
	].includes(obj.meta.material_type));
	const sort_local = ([key1], [key2]) => {
		return key1.localeCompare(key2);
	};
	materialtype_controller.sort(sort_local);
	materialtype_input.sort(sort_local);
	materialtype_output.sort(sort_local);
	materialtype_rest.sort(sort_local);
	return [
		...materialtype_controller,
		...materialtype_input,
		...materialtype_output,
		...materialtype_rest
	];
};
var sort_difficulty = (entries) => {
	let difficulty_recommend = entries.filter(([, obj]) => obj.meta.difficulty == "recommend");
	let difficulty_advanced = entries.filter(([, obj]) => obj.meta.difficulty == "advanced");
	let difficulty_expert = entries.filter(([, obj]) => obj.meta.difficulty == "expert");
	let difficulty_rest = entries.filter(([, obj]) => ![
		"recommend",
		"advanced",
		"expert"
	].includes(obj.meta.difficulty));
	difficulty_recommend = sort_materialtype(difficulty_recommend);
	difficulty_advanced = sort_materialtype(difficulty_advanced);
	difficulty_expert = sort_materialtype(difficulty_expert);
	difficulty_rest = sort_materialtype(difficulty_rest);
	return [
		...difficulty_recommend,
		...difficulty_advanced,
		...difficulty_expert,
		...difficulty_rest
	];
};
var mks_items_sorted_recommend = (entries, hide_EOL = false) => {
	let status_active = entries.filter(([, obj]) => obj.meta.status == "active");
	let status_deprecated = entries.filter(([, obj]) => obj.meta.status == "deprecated");
	let status_EOL = entries.filter(([, obj]) => obj.meta.status == "EOL");
	let status_rest = entries.filter(([, obj]) => ![
		"active",
		"deprecated",
		"EOL"
	].includes(obj.meta.status));
	status_active = sort_difficulty(status_active);
	status_deprecated = sort_difficulty(status_deprecated);
	status_EOL = sort_difficulty(status_EOL);
	status_rest = sort_difficulty(status_rest);
	return [
		...status_active,
		...status_deprecated,
		...status_rest,
		...hide_EOL ? [] : status_EOL
	];
};
var mks_items_sorted_material_number = (entries, hide_EOL = true) => {
	if (hide_EOL) entries = entries.filter(([, obj]) => obj.meta.status !== "EOL");
	const sort_material_number = ([, item1], [, item2]) => {
		return item1.meta.material_number - item2.meta.material_number;
	};
	entries.sort(sort_material_number);
	return entries;
};
var mks_items_sorted = (mks_parts_raw, settings = {}) => {
	const entries = Object.entries(mks_parts_raw);
	let sortedEntries = [];
	if (settings.sorting == "recommend") sortedEntries = mks_items_sorted_recommend(entries, settings.hide_EOL);
	else sortedEntries = mks_items_sorted_material_number(entries, settings.hide_EOL);
	return Object.fromEntries(sortedEntries);
};
var removeSoftHyphens = (text) => text?.replace(/\u00AD|&shy;/g, "");
var includesText = (a, b, caseSensitive = false) => {
	a = removeSoftHyphens(a);
	b = removeSoftHyphens(b);
	if (caseSensitive == false) {
		a = a?.toLowerCase();
		b = b?.toLowerCase();
	}
	return a?.includes(b);
};
var filter_with_text = (item, item_name, searchText, searchInContent = false, searchCaseSensitive = false) => {
	return includesText(item_name, searchText, searchCaseSensitive) || includesText(item.excerpt, searchText, searchCaseSensitive) || includesText(item.meta.material_short_descr, searchText, searchCaseSensitive) || includesText(item.meta.title, searchText, searchCaseSensitive) || includesText(item.meta.tags?.join(", "), searchText, searchCaseSensitive) || includesText(item.data?.tags?.join(", "), searchText, searchCaseSensitive) || (searchInContent ? includesText(item.content_text, searchText, searchCaseSensitive) : false);
};
var filterObjItemsWithSearchText = (obj, searchText, searchInContent) => {
	const result = {};
	for (const [item_name, item] of Object.entries(obj)) if (filter_with_text(item, item_name, searchText, searchInContent)) result[item_name] = item;
	return result;
};
var filterByMaterialType = (obj, by_material_type) => {
	if (by_material_type && by_material_type != "") {
		const result = {};
		for (const [item_name, item] of Object.entries(obj)) if (item.meta.material_type == by_material_type) result[item_name] = item;
		return result;
	} else return obj;
};
var SETTINGS_STORAGE_KEY = "mks-settings";
var defaultSettings = () => ({
	sorting: "material_number",
	hide_EOL: true,
	search_in_content: false,
	part_url_style: URL_STYLE_TEIL
});
var settingsValid = {
	sorting: (value) => ["recommend", "material_number"].includes(value),
	hide_EOL: (value) => typeof value === "boolean",
	search_in_content: (value) => typeof value === "boolean",
	part_url_style: (value) => [URL_STYLE_PART, URL_STYLE_TEIL].includes(value)
};
var loadSettings = () => {
	const settings = defaultSettings();
	const stored = Plugin.getItem(SETTINGS_STORAGE_KEY);
	if (stored && typeof stored === "object") {
		for (const [key, isValid] of Object.entries(settingsValid)) if (isValid(stored[key])) settings[key] = stored[key];
	}
	return settings;
};
var saveSettings = (settings) => Plugin.set(SETTINGS_STORAGE_KEY, { ...settings });
var useMDContentStore = defineStore("MDContent", {
	state: () => ({
		mks: {
			welcome: mksContent_default.welcome,
			parts: mksContent_default.parts,
			tags: mksContent_default.tags
		},
		settings: loadSettings(),
		about: about_default
	}),
	getters: { parts_filtered: (state) => {
		return (filterObj) => {
			return filterByMaterialType(filterObjItemsWithSearchText(mks_items_sorted(state.mks.parts, {
				hide_EOL: state.settings.hide_EOL,
				sorting: state.settings.sorting
			}), filterObj.by_searchText ? filterObj.by_searchText : "", state.settings.search_in_content), filterObj.by_material_type);
		};
	} },
	actions: {}
});
//#endregion
export { useMDContentStore as n, saveSettings as t };
