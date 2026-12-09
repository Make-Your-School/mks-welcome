import { n as client } from "./Platform-3_x3EUk-.js";
import { o as noop } from "./event-CZ3cWPqD.js";
import { r as isDate, s as isRegexp } from "./pinia-Bjebch6C.js";
//#region node_modules/quasar/src/plugins/storage/engine/web-storage.js
function encode(value) {
	if (isDate(value) === true) return "__q_date|" + value.getTime();
	if (isRegexp(value) === true) return "__q_expr|" + value.source;
	if (typeof value === "number") return "__q_numb|" + value;
	if (typeof value === "boolean") return "__q_bool|" + (value ? "1" : "0");
	if (typeof value === "string") return "__q_strn|" + value;
	if (typeof value === "function") return "__q_strn|" + value.toString();
	if (value === Object(value)) return "__q_objt|" + JSON.stringify(value);
	return value;
}
function decode(value) {
	if (value.length < 9) return value;
	const type = value.substring(0, 8);
	const source = value.substring(9);
	switch (type) {
		case "__q_date":
			const number = Number(source);
			return new Date(Number.isNaN(number) === true ? source : number);
		case "__q_expr": return new RegExp(source);
		case "__q_numb": return Number(source);
		case "__q_bool": return Boolean(source === "1");
		case "__q_strn": return String(source);
		case "__q_objt": return JSON.parse(source);
		default: return value;
	}
}
function getEmptyStorage() {
	const getVal = () => null;
	return {
		has: () => false,
		hasItem: () => false,
		getLength: () => 0,
		getItem: getVal,
		getIndex: getVal,
		getKey: getVal,
		getAll: () => {},
		getAllKeys: () => [],
		set: noop,
		setItem: noop,
		remove: noop,
		removeItem: noop,
		clear: noop,
		isEmpty: () => true
	};
}
function getStorage(type) {
	const webStorage = window[type + "Storage"], get = (key) => {
		const item = webStorage.getItem(key);
		return item ? decode(item) : null;
	};
	const hasItem = (key) => webStorage.getItem(key) !== null;
	const setItem = (key, value) => {
		webStorage.setItem(key, encode(value));
	};
	const removeItem = (key) => {
		webStorage.removeItem(key);
	};
	return {
		has: hasItem,
		hasItem,
		getLength: () => webStorage.length,
		getItem: get,
		getIndex: (index) => index < webStorage.length ? get(webStorage.key(index)) : null,
		getKey: (index) => index < webStorage.length ? webStorage.key(index) : null,
		getAll: () => {
			let key;
			const result = {}, len = webStorage.length;
			for (let i = 0; i < len; i++) {
				key = webStorage.key(i);
				result[key] = get(key);
			}
			return result;
		},
		getAllKeys: () => {
			const result = [], len = webStorage.length;
			for (let i = 0; i < len; i++) result.push(webStorage.key(i));
			return result;
		},
		set: setItem,
		setItem,
		remove: removeItem,
		removeItem,
		clear: () => {
			webStorage.clear();
		},
		isEmpty: () => webStorage.length === 0
	};
}
//#endregion
//#region node_modules/quasar/src/plugins/storage/LocalStorage.js
var storage = client.has.webStorage === false ? getEmptyStorage() : getStorage("local");
var Plugin = { install({ $q }) {
	$q.localStorage = storage;
} };
Object.assign(Plugin, storage);
//#endregion
export { getEmptyStorage as n, getStorage as r, Plugin as t };
