import { Z as markRaw } from "./vue.esm-bundler-CSDxXasc.js";
//#region src/content_md/helperFn.js
var extractFrontmatterImports = (item) => {
	const exclude = ["default", "excerpt"];
	return Object.keys(item).filter((key) => !exclude.includes(key)).reduce((obj, key) => {
		obj[key] = item[key];
		return obj;
	}, {});
};
var importSingleFile = (importedObj, path_base, path_readme = void 0, name = void 0) => {
	const result = {};
	result.name = name;
	result.path_readme = path_readme;
	result.path_base = path_base;
	result.raw = importedObj;
	result.content = markRaw(importedObj.default);
	result.excerpt = importedObj.excerpt;
	result.meta = extractFrontmatterImports(importedObj);
	return result;
};
//#endregion
export { importSingleFile as t };
