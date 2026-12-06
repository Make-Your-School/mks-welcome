import { l as computed, y as h } from "./vue.esm-bundler-DkjeOeAQ.js";
//#region node_modules/quasar/src/composables/use-form/private.use-form.js
var useFormProps = { name: String };
function useFormInject(formAttrs = {}) {
	return (child, action, className) => {
		child[action](h("input", {
			class: "hidden" + (className || ""),
			...formAttrs.value
		}));
	};
}
function useFormInputNameAttr(props) {
	return computed(() => props.name || props.for);
}
//#endregion
export { useFormInputNameAttr as n, useFormProps as r, useFormInject as t };
