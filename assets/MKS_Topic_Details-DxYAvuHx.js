import { B as resolveDynamicComponent, F as openBlock, G as withCtx, U as watch, d as computed, f as createBaseVNode, h as createElementBlock, lt as toDisplayString, p as createBlock, s as Fragment, v as createVNode } from "./vue.esm-bundler-CSDxXasc.js";
import { t as useMeta } from "./use-meta-KML9tYpJ.js";
import { o as useRouter } from "./vue-router-ctWEaU81.js";
import { t as QBtn_default } from "./QBtn-CxEEcRwY.js";
import { t as QPage_default } from "./QPage-DCEP-UbS.js";
import { t as mksTopics } from "./mksTopics-DzNbFrPn.js";
//#region src/pages/MKS_Topic_Details.vue
var _hoisted_1 = { class: "q-pt-lg" };
var _hoisted_2 = ["href"];
var _hoisted_3 = { key: 1 };
var _sfc_main = {
	__name: "MKS_Topic_Details",
	props: { topic_name: String },
	setup(__props) {
		const props = __props;
		const topic = computed(() => mksTopics[props.topic_name]);
		const sourceURL = computed(() => `https://github.com/Make-Your-School/mks-welcome/blob/main/public/${topic.value.path_base}readme.md`);
		watch(() => props.topic_name, () => window.scrollTo(0, 0), { immediate: true });
		useMeta(() => ({ title: topic.value?.meta.title ?? props.topic_name }));
		const router = useRouter();
		function backHandler() {
			if (window.history.state?.back) router.back();
			else router.push("/topics");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(QPage_default, { class: "q-pa-md" }, {
				default: withCtx(() => [createVNode(QBtn_default, {
					flat: "",
					dense: "",
					round: "",
					icon: "arrow_back",
					"aria-label": "zurück",
					class: "fixed-top-left q-ma-sm",
					style: { "left": "2.5em" },
					onClick: _cache[0] || (_cache[0] = ($event) => backHandler())
				}), createBaseVNode("div", _hoisted_1, [topic.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					(openBlock(), createBlock(resolveDynamicComponent(topic.value.content), { key: topic.value.name })),
					_cache[1] || (_cache[1] = createBaseVNode("hr", null, null, -1)),
					createBaseVNode("a", {
						href: sourceURL.value,
						target: "_blank"
					}, "edit source", 8, _hoisted_2)
				], 64)) : (openBlock(), createElementBlock("p", _hoisted_3, "Zu „" + toDisplayString(__props.topic_name) + "“ gibt es noch keine Seite.", 1))])]),
				_: 1
			});
		};
	}
};
//#endregion
export { _sfc_main as default };
