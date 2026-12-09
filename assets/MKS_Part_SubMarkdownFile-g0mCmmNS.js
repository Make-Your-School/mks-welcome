import { F as openBlock, G as withCtx, W as watchEffect, _ as createTextVNode, at as unref, et as ref, f as createBaseVNode, lt as toDisplayString, p as createBlock, v as createVNode } from "./vue.esm-bundler-CSDxXasc.js";
import { t as useMeta } from "./use-meta-KML9tYpJ.js";
import { a as useRoute, o as useRouter } from "./vue-router-AN5mYWLL.js";
import { i as partPath, n as URL_STYLE_TEIL, t as URL_STYLE_PART } from "./partAlias-CqZ4DIvb.js";
import { t as QBtn_default } from "./QBtn-BKXGr5mP.js";
import { t as _sfc_main$1 } from "./MyMarkdown-C2SZbVD6.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-DYah3zau.js";
import { n as useMDContentStore } from "./mdContent-Bd3gb8Tb.js";
import { t as QPage_default } from "./QPage-BuRa0LBk.js";
//#region src/pages/MKS_Part_SubMarkdownFile.vue
var _hoisted_1 = ["href"];
var MKS_Part_SubMarkdownFile_default = /* @__PURE__ */ _plugin_vue_export_helper_default({
	__name: "MKS_Part_SubMarkdownFile",
	props: {
		part_name: String,
		pathMatch: Array
	},
	setup(__props) {
		const props = __props;
		console.log("props.part_name", props.part_name);
		console.log("props.pathMatch", props.pathMatch);
		const mdContent = useMDContentStore();
		console.log("mdContent", mdContent);
		const part = mdContent.mks.parts[props.part_name];
		console.log("part", part);
		const mysLink = location.href;
		const route = useRoute();
		useMeta(() => {
			return { title: `${props.pathMatch.at(-1).replace(/\.md$/, "")} - ${part.meta.title.replaceAll("­", "")}` };
		});
		const urlWebSource = part.submodule.urlWeb + "/blob/main/" + props.pathMatch.join("/");
		const appPartURL = ref(partPath(props.part_name, route.path.startsWith("/teil/") ? URL_STYLE_TEIL : URL_STYLE_PART));
		const mdFile = ref(`/${part.path_base}${props.pathMatch.join("/")}`);
		const mdFileContent = ref("");
		const router = useRouter();
		async function backHandler() {
			if (window.history.state?.back) await router.back();
			else {
				console.log("appPartURL", appPartURL.value);
				router.push(appPartURL.value);
			}
		}
		watchEffect(async () => {
			mdFile.value = `/${part.path_base}${props.pathMatch.join("/")}`;
			mdFileContent.value = await (await fetch(mdFile.value)).text();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(QPage_default, { class: "part-detail-page" }, {
				default: withCtx(() => [
					createVNode(QBtn_default, {
						flat: "",
						dense: "",
						round: "",
						icon: "arrow_back",
						"aria-label": "zurück",
						onClick: _cache[0] || (_cache[0] = ($event) => backHandler()),
						class: "fixed-top-left q-ma-sm back",
						style: { "left": "2.5em" }
					}),
					createVNode(_sfc_main$1, {
						source: mdFileContent.value,
						filePath: mdFile.value
					}, null, 8, ["source", "filePath"]),
					_cache[1] || (_cache[1] = createBaseVNode("hr", null, null, -1)),
					createBaseVNode("a", { href: unref(mysLink) }, toDisplayString(props.part_name + "/" + props.pathMatch.join("/")), 9, _hoisted_1),
					_cache[2] || (_cache[2] = createTextVNode(" - (")),
					createBaseVNode("a", {
						href: urlWebSource,
						target: "_blank"
					}, "edit source"),
					_cache[3] || (_cache[3] = createTextVNode(") "))
				]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-79261317"]]);
//#endregion
export { MKS_Part_SubMarkdownFile_default as default };
