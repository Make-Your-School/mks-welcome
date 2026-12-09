import { F as openBlock, G as withCtx, L as renderList, _ as createTextVNode, at as unref, f as createBaseVNode, h as createElementBlock, lt as toDisplayString, m as createCommentVNode, s as Fragment, v as createVNode, z as resolveComponent } from "./vue.esm-bundler-CSDxXasc.js";
import { i as partPath } from "./partAlias-CqZ4DIvb.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-DYah3zau.js";
import { n as useMDContentStore } from "./mdContent-Bd3gb8Tb.js";
//#region src/components/TagBauteilListe.vue
var _hoisted_1 = { key: 0 };
var TagBauteilListe_default = /* @__PURE__ */ _plugin_vue_export_helper_default({
	__name: "TagBauteilListe",
	props: { tag: Object },
	setup(__props) {
		const mdContent = useMDContentStore();
		return (_ctx, _cache) => {
			const _component_router_link = resolveComponent("router-link");
			return __props.tag.parts ? (openBlock(), createElementBlock("div", _hoisted_1, [_cache[0] || (_cache[0] = createBaseVNode("h2", null, "Bauteile", -1)), createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.tag.parts, (part_item, part_name) => {
				return openBlock(), createElementBlock("li", { key: part_name }, [createVNode(_component_router_link, {
					to: unref(partPath)(part_name, unref(mdContent).settings.part_url_style),
					class: "clickable"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(part_name) + " " + toDisplayString(part_item.meta?.id), 1)]),
					_: 2
				}, 1032, ["to"])]);
			}), 128))])])) : createCommentVNode("", true);
		};
	}
}, [["__scopeId", "data-v-4cc0d30d"]]);
//#endregion
export { TagBauteilListe_default as t };
