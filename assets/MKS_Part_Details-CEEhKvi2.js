import { B as resolveDynamicComponent, F as openBlock, G as withCtx, L as renderList, _ as createTextVNode, at as unref, d as computed, f as createBaseVNode, h as createElementBlock, lt as toDisplayString, m as createCommentVNode, p as createBlock, s as Fragment, v as createVNode, z as resolveComponent } from "./vue.esm-bundler-CSDxXasc.js";
import { t as useMeta } from "./use-meta-KML9tYpJ.js";
import { i as onBeforeRouteUpdate, o as useRouter, r as onBeforeRouteLeave } from "./vue-router-AN5mYWLL.js";
import { t as QBtn_default } from "./QBtn-BKXGr5mP.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-DYah3zau.js";
import { n as useMDContentStore } from "./mdContent-Bd3gb8Tb.js";
import { t as QPage_default } from "./QPage-BuRa0LBk.js";
//#region src/pages/MKS_Part_Details.vue
var _hoisted_1 = { class: "info" };
var _hoisted_2 = { class: "material_number" };
var _hoisted_3 = { class: "title" };
var _hoisted_4 = { class: "part_description" };
var _hoisted_5 = ["alt"];
var _hoisted_6 = {
	key: 0,
	class: "part-libraries"
};
var _hoisted_7 = ["href"];
var _hoisted_8 = ["href"];
var MKS_Part_Details_default = /* @__PURE__ */ _plugin_vue_export_helper_default({
	__name: "MKS_Part_Details",
	props: { part_name: String },
	setup(__props) {
		const props = __props;
		console.log("props.part_name", props.part_name);
		const mdContent = useMDContentStore();
		console.log("mdContent", mdContent);
		const part = mdContent.mks.parts[props.part_name];
		console.log("part", part);
		const mysLink = location.href;
		window.scrollTo(0, 0);
		useMeta(() => ({ title: part.meta.title.replaceAll("­", "") }));
		const coverImage = `/${part.path_base}/${part.meta.coverImage}`;
		const libraries = computed(() => part?.meta?.arduino_libraries ?? []);
		const part_description = computed(() => {
			return `${(part?.meta?.repo_manufacture ?? part?.meta?.manufacture)?.replace(/([A-Z])/g, " $1")} - ${part?.meta?.repo_part?.replaceAll("_", " ")}`;
		});
		const router = useRouter();
		async function backHandler() {
			if (window.history.state?.back) {
				console.log("canGoBack");
				await router.back();
			} else router.push("/");
		}
		onBeforeRouteLeave((to, from) => {
			console.log("onBeforeRouteLeave");
			console.log("to", to);
			console.log("from", from);
		});
		onBeforeRouteUpdate(async (to, from) => {
			console.log("onBeforeRouteUpdate");
			console.log("to", to);
			console.log("from", from);
		});
		return (_ctx, _cache) => {
			const _component_router_link = resolveComponent("router-link");
			return openBlock(), createBlock(QPage_default, { class: "part-detail-page" }, {
				default: withCtx(() => [
					createVNode(QBtn_default, {
						flat: "",
						dense: "",
						round: "",
						icon: "arrow_back",
						"aria-label": "zurück zur Übersicht",
						class: "fixed-top-left q-ma-sm back",
						style: { "left": "2.5em" },
						onClick: _cache[0] || (_cache[0] = ($event) => backHandler())
					}),
					createBaseVNode("header", null, [createBaseVNode("div", _hoisted_1, [
						createBaseVNode("h2", _hoisted_2, toDisplayString(unref(part).meta.material_number), 1),
						createBaseVNode("h1", _hoisted_3, toDisplayString(unref(part).meta.title), 1),
						createBaseVNode("h4", _hoisted_4, toDisplayString(part_description.value), 1)
					]), createBaseVNode("img", {
						src: coverImage,
						alt: unref(part).meta.title
					}, null, 8, _hoisted_5)]),
					libraries.value.length ? (openBlock(), createElementBlock("div", _hoisted_6, [
						_cache[2] || (_cache[2] = createBaseVNode("strong", null, "Benötigte Bibliotheken:", -1)),
						createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(libraries.value, (name) => {
							return openBlock(), createElementBlock("li", { key: name }, [createBaseVNode("code", null, toDisplayString(name), 1)]);
						}), 128))]),
						createVNode(_component_router_link, { to: "/topics/Bibliotheken" }, {
							default: withCtx(() => _cache[1] || (_cache[1] = [createTextVNode("So installierst du sie")])),
							_: 1
						})
					])) : createCommentVNode("", true),
					(openBlock(), createBlock(resolveDynamicComponent(unref(part).content), { class: "part-content" })),
					_cache[3] || (_cache[3] = createBaseVNode("hr", null, null, -1)),
					createBaseVNode("a", { href: unref(mysLink) }, toDisplayString(props.part_name), 9, _hoisted_7),
					_cache[4] || (_cache[4] = createTextVNode(" - (")),
					createBaseVNode("a", {
						href: unref(part).submodule.urlWeb,
						target: "_blank"
					}, "edit source", 8, _hoisted_8),
					_cache[5] || (_cache[5] = createTextVNode(") "))
				]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-aaf20d48"]]);
//#endregion
export { MKS_Part_Details_default as default };
