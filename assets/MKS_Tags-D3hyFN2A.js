import { F as openBlock, G as withCtx, L as renderList, d as computed, et as ref, f as createBaseVNode, h as createElementBlock, p as createBlock, s as Fragment, v as createVNode, z as resolveComponent } from "./vue.esm-bundler-CSDxXasc.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-DYah3zau.js";
import { t as QCard_default } from "./QCard-B1O7YFY3.js";
import { n as useMDContentStore } from "./mdContent-Bd3gb8Tb.js";
import { t as QPage_default } from "./QPage-BuRa0LBk.js";
import { t as QCardSection_default } from "./QCardSection-CZdQnv1s.js";
import { t as QInput_default } from "./QInput-kgh92h3Q.js";
import { t as TagBauteilListe_default } from "./TagBauteilListe-BsfPQLP0.js";
//#region src/components/TagOverview.vue
var _hoisted_1$1 = ["innerHTML"];
var TagOverview_default = /* @__PURE__ */ _plugin_vue_export_helper_default({
	__name: "TagOverview",
	props: { tag: Object },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(QCard_default, { class: "tag-overview" }, {
				default: withCtx(() => [createVNode(QCardSection_default, null, {
					default: withCtx(() => [createBaseVNode("div", { innerHTML: __props.tag.excerpt }, null, 8, _hoisted_1$1), createVNode(TagBauteilListe_default, { tag: __props.tag }, null, 8, ["tag"])]),
					_: 1
				})]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-afb5b414"]]);
//#endregion
//#region src/pages/MKS_Tags.vue
var _hoisted_1 = { class: "card-wrapper row items-stretch" };
var MKS_Tags_default = /* @__PURE__ */ _plugin_vue_export_helper_default({
	__name: "MKS_Tags",
	setup(__props) {
		const mdContent = useMDContentStore();
		console.log("mdContent", mdContent);
		const mks_tags = ref(mdContent.mks.tags);
		const searchText = ref("");
		const check_searchTextInReadme = (readme, item_name) => {
			return item_name?.toLowerCase().includes(searchText.value.toLowerCase()) || readme.content_text.toLowerCase().includes(searchText.value.toLowerCase()) || readme.data?.tags?.join(", ").toLowerCase().includes(searchText.value.toLowerCase());
		};
		const getObjItemsWithSearchTextInReadme = (obj) => {
			const result = {};
			for (const [item_name, item] of Object.entries(obj)) if (check_searchTextInReadme(item, item_name)) result[item_name] = item;
			return result;
		};
		const mks_items_filtered = computed(() => {
			return { ...getObjItemsWithSearchTextInReadme(mks_tags.value) };
		});
		return (_ctx, _cache) => {
			const _component_router_link = resolveComponent("router-link");
			return openBlock(), createBlock(QPage_default, { class: "my-page" }, {
				default: withCtx(() => [createBaseVNode("div", null, [createVNode(QInput_default, {
					rounded: "",
					outlined: "",
					modelValue: searchText.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchText.value = $event),
					label: "Suche:"
				}, null, 8, ["modelValue"])]), createBaseVNode("ul", _hoisted_1, [(openBlock(true), createElementBlock(Fragment, null, renderList(mks_items_filtered.value, (mks_item, mks_item_name) => {
					return openBlock(), createElementBlock("li", {
						key: mks_item_name,
						class: "my-card q-pa-md"
					}, [createVNode(_component_router_link, {
						to: `/tag/${mks_item_name}`,
						class: "clickable"
					}, {
						default: withCtx(() => [createVNode(TagOverview_default, { tag: mks_item }, null, 8, ["tag"])]),
						_: 2
					}, 1032, ["to"])]);
				}), 128))])]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-0298f64c"]]);
//#endregion
export { MKS_Tags_default as default };
