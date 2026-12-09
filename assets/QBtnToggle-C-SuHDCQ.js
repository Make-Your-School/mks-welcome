import { d as computed, x as h } from "./vue.esm-bundler-CSDxXasc.js";
import { i as hSlot, n as hMergeSlot, o as createComponent } from "./render-Cg54Eti2.js";
import { n as getBtnDesignAttr, t as QBtn_default } from "./QBtn-BKXGr5mP.js";
import { r as useFormProps, t as useFormInject } from "./private.use-form-CJXwR9Ln.js";
//#region node_modules/quasar/src/components/btn-group/QBtnGroup.js
var QBtnGroup_default = createComponent({
	name: "QBtnGroup",
	props: {
		unelevated: Boolean,
		outline: Boolean,
		flat: Boolean,
		rounded: Boolean,
		square: Boolean,
		push: Boolean,
		stretch: Boolean,
		glossy: Boolean,
		spread: Boolean
	},
	setup(props, { slots }) {
		const classes = computed(() => {
			const cls = [
				"unelevated",
				"outline",
				"flat",
				"rounded",
				"square",
				"push",
				"stretch",
				"glossy"
			].filter((t) => props[t] === true).map((t) => `q-btn-group--${t}`).join(" ");
			return `q-btn-group row no-wrap${cls.length !== 0 ? " " + cls : ""}` + (props.spread === true ? " q-btn-group--spread" : " inline");
		});
		return () => h("div", { class: classes.value }, hSlot(slots.default));
	}
});
//#endregion
//#region node_modules/quasar/src/components/btn-toggle/QBtnToggle.js
var QBtnToggle_default = createComponent({
	name: "QBtnToggle",
	props: {
		...useFormProps,
		modelValue: { required: true },
		options: {
			type: Array,
			required: true,
			validator: (v) => v.every((opt) => ("label" in opt || "icon" in opt || "slot" in opt) && "value" in opt)
		},
		color: String,
		textColor: String,
		toggleColor: {
			type: String,
			default: "primary"
		},
		toggleTextColor: String,
		outline: Boolean,
		flat: Boolean,
		unelevated: Boolean,
		rounded: Boolean,
		push: Boolean,
		glossy: Boolean,
		size: String,
		padding: String,
		noCaps: Boolean,
		noWrap: Boolean,
		dense: Boolean,
		readonly: Boolean,
		disable: Boolean,
		stack: Boolean,
		stretch: Boolean,
		spread: Boolean,
		clearable: Boolean,
		ripple: {
			type: [Boolean, Object],
			default: true
		}
	},
	emits: [
		"update:modelValue",
		"clear",
		"click"
	],
	setup(props, { slots, emit }) {
		const hasActiveValue = computed(() => props.options.find((opt) => opt.value === props.modelValue) !== void 0);
		const injectFormInput = useFormInject(computed(() => ({
			type: "hidden",
			name: props.name,
			value: props.modelValue
		})));
		const btnDesignAttr = computed(() => getBtnDesignAttr(props));
		const btnOptionDesign = computed(() => ({
			rounded: props.rounded,
			dense: props.dense,
			...btnDesignAttr.value
		}));
		const btnOptions = computed(() => props.options.map((item, i) => {
			const { attrs, value, slot, ...opt } = item;
			return {
				slot,
				props: {
					key: i,
					"aria-pressed": value === props.modelValue ? "true" : "false",
					...attrs,
					...opt,
					...btnOptionDesign.value,
					disable: props.disable === true || opt.disable === true,
					color: value === props.modelValue ? mergeOpt(opt, "toggleColor") : mergeOpt(opt, "color"),
					textColor: value === props.modelValue ? mergeOpt(opt, "toggleTextColor") : mergeOpt(opt, "textColor"),
					noCaps: mergeOpt(opt, "noCaps") === true,
					noWrap: mergeOpt(opt, "noWrap") === true,
					size: mergeOpt(opt, "size"),
					padding: mergeOpt(opt, "padding"),
					ripple: mergeOpt(opt, "ripple"),
					stack: mergeOpt(opt, "stack") === true,
					stretch: mergeOpt(opt, "stretch") === true,
					onClick(e) {
						set(value, item, e);
					}
				}
			};
		}));
		function set(value, opt, e) {
			if (props.readonly !== true) {
				if (props.modelValue === value) {
					if (props.clearable === true) {
						emit("update:modelValue", null, null);
						emit("clear");
					}
				} else emit("update:modelValue", value, opt);
				emit("click", e);
			}
		}
		function mergeOpt(opt, key) {
			return opt[key] === void 0 ? props[key] : opt[key];
		}
		function getContent() {
			const child = btnOptions.value.map((opt) => h(QBtn_default, opt.props, opt.slot !== void 0 ? slots[opt.slot] : void 0));
			if (props.name !== void 0 && props.disable !== true && hasActiveValue.value === true) injectFormInput(child, "push");
			return hMergeSlot(slots.default, child);
		}
		return () => h(QBtnGroup_default, {
			class: "q-btn-toggle",
			...btnDesignAttr.value,
			rounded: props.rounded,
			stretch: props.stretch,
			glossy: props.glossy,
			spread: props.spread
		}, getContent);
	}
});
//#endregion
export { QBtnToggle_default as t };
