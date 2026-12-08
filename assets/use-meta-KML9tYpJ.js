import { D as onActivated, N as onUnmounted, U as watch, d as computed, j as onDeactivated } from "./vue.esm-bundler-CSDxXasc.js";
import "./Platform-3_x3EUk-.js";
//#region node_modules/quasar/src/utils/extend/extend.js
var toString = Object.prototype.toString, hasOwn = Object.prototype.hasOwnProperty, notPlainObject = new Set([
	"Boolean",
	"Number",
	"String",
	"Function",
	"Array",
	"Date",
	"RegExp"
].map((name) => "[object " + name + "]"));
function isPlainObject(obj) {
	if (obj !== Object(obj) || notPlainObject.has(toString.call(obj)) === true) return false;
	if (obj.constructor && hasOwn.call(obj, "constructor") === false && hasOwn.call(obj.constructor.prototype, "isPrototypeOf") === false) return false;
	let key;
	for (key in obj);
	return key === void 0 || hasOwn.call(obj, key);
}
function extend() {
	let options, name, src, copy, copyIsArray, clone, target = arguments[0] || {}, i = 1, deep = false;
	const length = arguments.length;
	if (typeof target === "boolean") {
		deep = target;
		target = arguments[1] || {};
		i = 2;
	}
	if (Object(target) !== target && typeof target !== "function") target = {};
	if (length === i) {
		target = this;
		i--;
	}
	for (; i < length; i++) if ((options = arguments[i]) !== null) for (name in options) {
		src = target[name];
		copy = options[name];
		if (target === copy) continue;
		if (deep === true && copy && ((copyIsArray = Array.isArray(copy)) || isPlainObject(copy) === true)) {
			if (copyIsArray === true) clone = Array.isArray(src) === true ? src : [];
			else clone = isPlainObject(src) === true ? src : {};
			target[name] = extend(deep, clone, copy);
		} else if (copy !== void 0) target[name] = copy;
	}
	return target;
}
//#endregion
//#region node_modules/quasar/src/plugins/meta/Meta.js
var updateId = null, currentClientMeta;
var clientList = [];
function normalize(meta) {
	if (meta.title) {
		meta.title = meta.titleTemplate ? meta.titleTemplate(meta.title) : meta.title;
		delete meta.titleTemplate;
	}
	[["meta", "content"], ["link", "href"]].forEach((type) => {
		const metaType = meta[type[0]], metaProp = type[1];
		for (const name in metaType) {
			const metaLink = metaType[name];
			if (metaLink.template) if (Object.keys(metaLink).length === 1) delete metaType[name];
			else {
				metaLink[metaProp] = metaLink.template(metaLink[metaProp] || "");
				delete metaLink.template;
			}
		}
	});
}
function changed(old, def) {
	if (Object.keys(old).length !== Object.keys(def).length) return true;
	for (const key in old) if (old[key] !== def[key]) return true;
}
function bodyFilter(name) {
	return ["class", "style"].includes(name) === false;
}
function htmlFilter(name) {
	return ["lang", "dir"].includes(name) === false;
}
function diff(meta, other) {
	const add = {}, remove = {};
	if (meta === void 0) return {
		add: other,
		remove
	};
	if (meta.title !== other.title) add.title = other.title;
	[
		"meta",
		"link",
		"script",
		"htmlAttr",
		"bodyAttr"
	].forEach((type) => {
		const old = meta[type], cur = other[type];
		remove[type] = [];
		if (old === void 0 || old === null) {
			add[type] = cur;
			return;
		}
		add[type] = {};
		for (const key in old) if (cur.hasOwnProperty(key) === false) remove[type].push(key);
		for (const key in cur) if (old.hasOwnProperty(key) === false) add[type][key] = cur[key];
		else if (changed(old[key], cur[key]) === true) {
			remove[type].push(key);
			add[type][key] = cur[key];
		}
	});
	return {
		add,
		remove
	};
}
function apply({ add, remove }) {
	if (add.title) document.title = add.title;
	if (Object.keys(remove).length !== 0) {
		[
			"meta",
			"link",
			"script"
		].forEach((type) => {
			remove[type].forEach((name) => {
				document.head.querySelector(`${type}[data-qmeta="${name}"]`).remove();
			});
		});
		remove.htmlAttr.filter(htmlFilter).forEach((name) => {
			document.documentElement.removeAttribute(name);
		});
		remove.bodyAttr.filter(bodyFilter).forEach((name) => {
			document.body.removeAttribute(name);
		});
	}
	[
		"meta",
		"link",
		"script"
	].forEach((type) => {
		const metaType = add[type];
		for (const name in metaType) {
			const tag = document.createElement(type);
			for (const att in metaType[name]) if (att !== "innerHTML") tag.setAttribute(att, metaType[name][att]);
			tag.setAttribute("data-qmeta", name);
			if (type === "script") tag.innerHTML = metaType[name].innerHTML || "";
			document.head.appendChild(tag);
		}
	});
	Object.keys(add.htmlAttr).filter(htmlFilter).forEach((name) => {
		document.documentElement.setAttribute(name, add.htmlAttr[name] || "");
	});
	Object.keys(add.bodyAttr).filter(bodyFilter).forEach((name) => {
		document.body.setAttribute(name, add.bodyAttr[name] || "");
	});
}
function updateClientMeta() {
	updateId = null;
	const data = {
		title: "",
		titleTemplate: null,
		meta: {},
		link: {},
		script: {},
		htmlAttr: {},
		bodyAttr: {}
	};
	for (let i = 0; i < clientList.length; i++) {
		const { active, val } = clientList[i];
		if (active === true) extend(true, data, val);
	}
	normalize(data);
	apply(diff(currentClientMeta, data));
	currentClientMeta = data;
}
function planClientUpdate() {
	if (updateId !== null) clearTimeout(updateId);
	updateId = setTimeout(updateClientMeta, 50);
}
//#endregion
//#region node_modules/quasar/src/composables/use-meta/use-meta.js
function useMeta(metaOptions) {
	{
		const meta = { active: true };
		if (typeof metaOptions === "function") {
			const content = computed(metaOptions);
			meta.val = content.value;
			watch(content, (val) => {
				meta.val = val;
				if (meta.active === true) planClientUpdate();
			});
		} else meta.val = metaOptions;
		clientList.push(meta);
		planClientUpdate();
		onActivated(() => {
			meta.active = true;
			planClientUpdate();
		});
		onDeactivated(() => {
			meta.active = false;
			planClientUpdate();
		});
		onUnmounted(() => {
			clientList.splice(clientList.indexOf(meta), 1);
			planClientUpdate();
		});
	}
}
//#endregion
export { useMeta as t };
