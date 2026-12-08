import { F as openBlock, G as withCtx, L as renderList, _ as createTextVNode, at as unref, f as createBaseVNode, h as createElementBlock, lt as toDisplayString, p as createBlock, s as Fragment, v as createVNode } from "./vue.esm-bundler-CSDxXasc.js";
import { t as useMeta } from "./use-meta-KML9tYpJ.js";
import { n as QItem_default, t as QItemSection_default } from "./QItemSection-DnLGv-aV.js";
import { t as QList_default } from "./QList-BvtKb0t2.js";
import { t as QPage_default } from "./QPage-DCEP-UbS.js";
import { t as mksTopics } from "./mksTopics-DzNbFrPn.js";
//#region src/pages/MKS_Topics.vue
var _sfc_main = {
	__name: "MKS_Topics",
	setup(__props) {
		useMeta({ title: "Grundlagen" });
		const title = (topic) => topic.meta.title ?? topic.name;
		const topics = Object.values(mksTopics).sort((a, b) => title(a).localeCompare(title(b), "de"));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(QPage_default, { class: "q-pa-md" }, {
				default: withCtx(() => [_cache[0] || (_cache[0] = createBaseVNode("h1", null, "Grundlagen", -1)), createVNode(QList_default, {
					bordered: "",
					separator: "",
					class: "rounded-borders"
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(topics), (topic) => {
						return openBlock(), createBlock(QItem_default, {
							key: topic.name,
							to: `/topics/${topic.name}`
						}, {
							default: withCtx(() => [createVNode(QItemSection_default, null, {
								default: withCtx(() => [createTextVNode(toDisplayString(topic.meta.title ?? topic.name), 1)]),
								_: 2
							}, 1024)]),
							_: 2
						}, 1032, ["to"]);
					}), 128))]),
					_: 1
				})]),
				_: 1
			});
		};
	}
};
//#endregion
export { _sfc_main as default };
