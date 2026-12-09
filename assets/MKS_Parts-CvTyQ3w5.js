import { B as resolveDynamicComponent, F as openBlock, G as withCtx, L as renderList, at as unref, d as computed, et as ref, f as createBaseVNode, h as createElementBlock, lt as toDisplayString, nt as shallowRef, p as createBlock, s as Fragment, v as createVNode, z as resolveComponent } from "./vue.esm-bundler-CSDxXasc.js";
import { a as useRoute, o as useRouter } from "./vue-router-AN5mYWLL.js";
import { i as partPath } from "./partAlias-DIwKne6G.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-NON80aev.js";
import { t as QCard_default } from "./QCard-BFgQl7aU.js";
import { t as QPage_default } from "./QPage-Ck1zZKAS.js";
import { t as QCardSection_default } from "./QCardSection-2lUYGkfN.js";
import { n as useMDContentStore } from "./mdContent-CpvbluG0.js";
import { t as QInput_default } from "./QInput-DlG24Xh6.js";
import { t as QBtnToggle_default } from "./QBtnToggle-C-SuHDCQ.js";
//#region src/components/PartOverview.vue
var _hoisted_1$1 = ["src", "alt"];
var _hoisted_2$1 = { class: "material_number" };
var _hoisted_3 = { class: "title" };
var _hoisted_4 = { class: "type" };
var PartOverview_default = /* @__PURE__ */ _plugin_vue_export_helper_default({
	__name: "PartOverview",
	props: { mks_item: Object },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(QCard_default, { class: "part-overview" }, {
				default: withCtx(() => [createVNode(QCardSection_default, null, {
					default: withCtx(() => [createBaseVNode("img", {
						src: __props.mks_item.path_base + `/` + __props.mks_item.meta.coverImage,
						alt: __props.mks_item.meta.title
					}, null, 8, _hoisted_1$1)]),
					_: 1
				}), createVNode(QCardSection_default, { class: "info" }, {
					default: withCtx(() => [
						createBaseVNode("h2", _hoisted_2$1, toDisplayString(__props.mks_item.meta.material_number), 1),
						createBaseVNode("h1", _hoisted_3, toDisplayString(__props.mks_item.meta.title), 1),
						createBaseVNode("h2", _hoisted_4, toDisplayString(__props.mks_item.meta.material_type), 1)
					]),
					_: 1
				})]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-ae3c618c"]]);
//#endregion
//#region src/pages/MKS_Parts.vue
var _hoisted_1 = { class: "row wrap justify-start items-stretch content-start" };
var _hoisted_2 = { class: "card-wrapper row" };
var MKS_Parts_default = /* @__PURE__ */ _plugin_vue_export_helper_default({
	__name: "MKS_Parts",
	setup(__props) {
		const router = useRouter();
		const route = useRoute();
		const mdContent = useMDContentStore();
		console.log("mdContent", mdContent);
		const mks_welcome = mdContent.mks.welcome;
		const mks_parts = shallowRef(mdContent.mks.parts);
		const mks_parts_sorted = shallowRef(mdContent.mks.parts_sorted);
		console.log("mks_parts_sorted", mks_parts_sorted);
		const search_in_content = ref(false);
		const filter_by_type = computed({
			get() {
				return route.query.filter_by_type;
			},
			set(newValue) {
				router.replace({ query: {
					...route.query,
					filter_by_type: newValue
				} });
			}
		});
		const searchText = computed({
			get() {
				return route.query.searchText;
			},
			set(newValue) {
				router.replace({ query: {
					...route.query,
					searchText: newValue
				} });
			}
		});
		const mks_items_filtered = computed(() => {
			return mdContent.parts_filtered({
				by_searchText: searchText.value,
				by_material_type: filter_by_type.value,
				in_content: search_in_content.value
			});
		});
		return (_ctx, _cache) => {
			const _component_router_link = resolveComponent("router-link");
			return openBlock(), createBlock(QPage_default, { class: "my-page" }, {
				default: withCtx(() => [
					(openBlock(), createBlock(resolveDynamicComponent(unref(mks_welcome).content))),
					createBaseVNode("div", _hoisted_1, [createVNode(QInput_default, {
						class: "col-grow",
						rounded: "",
						outlined: "",
						modelValue: searchText.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchText.value = $event),
						label: "Suche:"
					}, null, 8, ["modelValue"]), createVNode(QBtnToggle_default, {
						rounded: "",
						outlined: "",
						modelValue: filter_by_type.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filter_by_type.value = $event),
						clearable: "",
						options: [
							{
								label: "Controller",
								value: "controller"
							},
							{
								label: "input",
								value: "input"
							},
							{
								label: "output",
								value: "output"
							},
							{
								label: "shield",
								value: "shield"
							}
						]
					}, null, 8, ["modelValue"])]),
					createBaseVNode("ul", _hoisted_2, [(openBlock(true), createElementBlock(Fragment, null, renderList(mks_items_filtered.value, (mks_item, mks_item_name) => {
						return openBlock(), createElementBlock("li", {
							key: mks_item_name,
							class: "my-card q-pa-md"
						}, [createVNode(_component_router_link, {
							to: unref(partPath)(mks_item_name, unref(mdContent).settings.part_url_style),
							class: "clickable"
						}, {
							default: withCtx(() => [createVNode(PartOverview_default, {
								mks_item,
								mks_parts: mks_parts.value
							}, null, 8, ["mks_item", "mks_parts"])]),
							_: 2
						}, 1032, ["to"])]);
					}), 128))])
				]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-cbed14db"]]);
//#endregion
export { MKS_Parts_default as default };
