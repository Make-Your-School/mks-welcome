import { B as resolveDynamicComponent, F as openBlock, G as withCtx, at as unref, p as createBlock, v as createVNode } from "./vue.esm-bundler-CSDxXasc.js";
import { t as QPage_default } from "./QPage-6b-wnmmC.js";
import { t as useMDContentStore } from "./mdContent-B7vufYhZ.js";
import { t as TagBauteilListe_default } from "./TagBauteilListe-BOWSP9pp.js";
//#region src/pages/MKS_Tag_Details.vue
var _sfc_main = {
	__name: "MKS_Tag_Details",
	props: { tag_name: String },
	setup(__props) {
		const props = __props;
		const mdContent = useMDContentStore();
		console.log("mdContent", mdContent);
		const tag = mdContent.mks.tags[props.tag_name];
		console.log("tag", tag);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(QPage_default, null, {
				default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent(unref(tag).content))), createVNode(TagBauteilListe_default, { tag: unref(tag) }, null, 8, ["tag"])]),
				_: 1
			});
		};
	}
};
//#endregion
export { _sfc_main as default };
