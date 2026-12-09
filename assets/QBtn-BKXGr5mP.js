import { K as withDirectives, b as getCurrentInstance, d as computed, et as ref, k as onBeforeUnmount, t as Transition, x as h } from "./vue.esm-bundler-CSDxXasc.js";
import { n as hMergeSlot, o as createComponent, s as createDirective } from "./render-Cg54Eti2.js";
import { a as listenOpts, c as prevent, d as stopAndPrevent, n as cleanEvt, s as position, t as addEvt, u as stop } from "./event-CZ3cWPqD.js";
import { t as isKeyCode } from "./key-composition-DIAar_b1.js";
import { i as useSizeProps, n as useSize, t as QIcon_default } from "./QIcon-CSYxEbUX.js";
import { t as QSpinner_default } from "./QSpinner-DGXb-9H_.js";
import { n as css } from "./dom-CrAIXDxb.js";
import { n as useRouterLinkNonMatchingProps, t as useRouterLink } from "./use-router-link-2MNiBzxk.js";
//#region node_modules/quasar/src/utils/throttle/throttle.js
function throttle(fn, limit = 250) {
	let wait = false, result;
	return function runThrottle() {
		if (wait === false) {
			wait = true;
			setTimeout(() => {
				wait = false;
			}, limit);
			result = fn.apply(this, arguments);
		}
		return result;
	};
}
//#endregion
//#region node_modules/quasar/src/directives/ripple/Ripple.js
function showRipple(evt, el, ctx, forceCenter) {
	if (ctx.modifiers.stop === true) stop(evt);
	const color = ctx.modifiers.color;
	let center = ctx.modifiers.center;
	center = center === true || forceCenter === true;
	const node = document.createElement("span"), innerNode = document.createElement("span"), pos = position(evt), { left, top, width, height } = el.getBoundingClientRect(), diameter = Math.sqrt(width * width + height * height), radius = diameter / 2, centerX = `${(width - diameter) / 2}px`, x = center ? centerX : `${pos.left - left - radius}px`, centerY = `${(height - diameter) / 2}px`, y = center ? centerY : `${pos.top - top - radius}px`;
	innerNode.className = "q-ripple__inner";
	css(innerNode, {
		height: `${diameter}px`,
		width: `${diameter}px`,
		transform: `translate3d(${x},${y},0) scale3d(.2,.2,1)`,
		opacity: 0
	});
	node.className = `q-ripple${color ? " text-" + color : ""}`;
	node.setAttribute("dir", "ltr");
	node.appendChild(innerNode);
	el.appendChild(node);
	const abort = () => {
		node.remove();
		clearTimeout(timer);
	};
	ctx.abort.push(abort);
	let timer = setTimeout(() => {
		innerNode.classList.add("q-ripple__inner--enter");
		innerNode.style.transform = `translate3d(${centerX},${centerY},0) scale3d(1,1,1)`;
		innerNode.style.opacity = .2;
		timer = setTimeout(() => {
			innerNode.classList.remove("q-ripple__inner--enter");
			innerNode.classList.add("q-ripple__inner--leave");
			innerNode.style.opacity = 0;
			timer = setTimeout(() => {
				node.remove();
				ctx.abort.splice(ctx.abort.indexOf(abort), 1);
			}, 275);
		}, 250);
	}, 50);
}
function updateModifiers(ctx, { modifiers, value, arg }) {
	const cfg = Object.assign({}, ctx.cfg.ripple, modifiers, value);
	ctx.modifiers = {
		early: cfg.early === true,
		stop: cfg.stop === true,
		center: cfg.center === true,
		color: cfg.color || arg,
		keyCodes: [].concat(cfg.keyCodes || 13)
	};
}
var Ripple_default = createDirective({
	name: "ripple",
	beforeMount(el, binding) {
		const cfg = binding.instance.$.appContext.config.globalProperties.$q.config || {};
		if (cfg.ripple === false) return;
		const ctx = {
			cfg,
			enabled: binding.value !== false,
			modifiers: {},
			abort: [],
			start(evt) {
				if (ctx.enabled === true && evt.qSkipRipple !== true && evt.type === (ctx.modifiers.early === true ? "pointerdown" : "click")) showRipple(evt, el, ctx, evt.qKeyEvent === true);
			},
			keystart: throttle((evt) => {
				if (ctx.enabled === true && evt.qSkipRipple !== true && isKeyCode(evt, ctx.modifiers.keyCodes) === true && evt.type === `key${ctx.modifiers.early === true ? "down" : "up"}`) showRipple(evt, el, ctx, true);
			}, 300)
		};
		updateModifiers(ctx, binding);
		el.__qripple = ctx;
		addEvt(ctx, "main", [
			[
				el,
				"pointerdown",
				"start",
				"passive"
			],
			[
				el,
				"click",
				"start",
				"passive"
			],
			[
				el,
				"keydown",
				"keystart",
				"passive"
			],
			[
				el,
				"keyup",
				"keystart",
				"passive"
			]
		]);
	},
	updated(el, binding) {
		if (binding.oldValue !== binding.value) {
			const ctx = el.__qripple;
			if (ctx !== void 0) {
				ctx.enabled = binding.value !== false;
				if (ctx.enabled === true && Object(binding.value) === binding.value) updateModifiers(ctx, binding);
			}
		}
	},
	beforeUnmount(el) {
		const ctx = el.__qripple;
		if (ctx !== void 0) {
			ctx.abort.forEach((fn) => {
				fn();
			});
			cleanEvt(ctx, "main");
			delete el._qripple;
		}
	}
});
//#endregion
//#region node_modules/quasar/src/composables/private.use-align/use-align.js
var alignMap = {
	left: "start",
	center: "center",
	right: "end",
	between: "between",
	around: "around",
	evenly: "evenly",
	stretch: "stretch"
};
var alignValues = Object.keys(alignMap);
var useAlignProps = { align: {
	type: String,
	validator: (v) => alignValues.includes(v)
} };
function useAlign(props) {
	return computed(() => {
		const align = props.align === void 0 ? props.vertical === true ? "stretch" : "left" : props.align;
		return `${props.vertical === true ? "items" : "justify"}-${alignMap[align]}`;
	});
}
//#endregion
//#region node_modules/quasar/src/components/btn/use-btn.js
var btnPadding = {
	none: 0,
	xs: 4,
	sm: 8,
	md: 16,
	lg: 24,
	xl: 32
};
var defaultSizes = {
	xs: 8,
	sm: 10,
	md: 14,
	lg: 20,
	xl: 24
};
var formTypes = [
	"button",
	"submit",
	"reset"
];
var mediaTypeRE = /[^\s]\/[^\s]/;
var btnDesignOptions = [
	"flat",
	"outline",
	"push",
	"unelevated"
];
function getBtnDesign(props, defaultValue) {
	if (props.flat === true) return "flat";
	if (props.outline === true) return "outline";
	if (props.push === true) return "push";
	if (props.unelevated === true) return "unelevated";
	return defaultValue;
}
function getBtnDesignAttr(props) {
	const design = getBtnDesign(props);
	return design !== void 0 ? { [design]: true } : {};
}
var useBtnProps = {
	...useSizeProps,
	...useRouterLinkNonMatchingProps,
	type: {
		type: String,
		default: "button"
	},
	label: [Number, String],
	icon: String,
	iconRight: String,
	...btnDesignOptions.reduce((acc, val) => (acc[val] = Boolean) && acc, {}),
	square: Boolean,
	rounded: Boolean,
	glossy: Boolean,
	size: String,
	fab: Boolean,
	fabMini: Boolean,
	padding: String,
	color: String,
	textColor: String,
	noCaps: Boolean,
	noWrap: Boolean,
	dense: Boolean,
	tabindex: [Number, String],
	ripple: {
		type: [Boolean, Object],
		default: true
	},
	align: {
		...useAlignProps.align,
		default: "center"
	},
	stack: Boolean,
	stretch: Boolean,
	loading: {
		type: Boolean,
		default: null
	},
	disable: Boolean,
	round: Boolean
};
function useBtn(props) {
	const sizeStyle = useSize(props, defaultSizes);
	const alignClass = useAlign(props);
	const { hasRouterLink, hasLink, linkTag, linkAttrs, navigateOnClick } = useRouterLink({ fallbackTag: "button" });
	const style = computed(() => {
		const obj = props.fab === false && props.fabMini === false ? sizeStyle.value : {};
		return props.padding !== void 0 ? Object.assign({}, obj, {
			padding: props.padding.split(/\s+/).map((v) => v in btnPadding ? btnPadding[v] + "px" : v).join(" "),
			minWidth: "0",
			minHeight: "0"
		}) : obj;
	});
	const isRounded = computed(() => props.rounded === true || props.fab === true || props.fabMini === true);
	const isActionable = computed(() => props.disable !== true && props.loading !== true);
	const tabIndex = computed(() => isActionable.value === true ? props.tabindex || 0 : -1);
	const design = computed(() => getBtnDesign(props, "standard"));
	const attributes = computed(() => {
		const acc = { tabindex: tabIndex.value };
		if (hasLink.value === true) Object.assign(acc, linkAttrs.value);
		else if (formTypes.includes(props.type) === true) acc.type = props.type;
		if (linkTag.value === "a") {
			if (props.disable === true) acc["aria-disabled"] = "true";
			else if (acc.href === void 0) acc.role = "button";
			if (hasRouterLink.value !== true && mediaTypeRE.test(props.type) === true) acc.type = props.type;
		} else if (props.disable === true) {
			acc.disabled = "";
			acc["aria-disabled"] = "true";
		}
		if (props.loading === true && props.percentage !== void 0) Object.assign(acc, {
			role: "progressbar",
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			"aria-valuenow": props.percentage
		});
		return acc;
	});
	return {
		classes: computed(() => {
			let colors;
			if (props.color !== void 0) if (props.flat === true || props.outline === true) colors = `text-${props.textColor || props.color}`;
			else colors = `bg-${props.color} text-${props.textColor || "white"}`;
			else if (props.textColor) colors = `text-${props.textColor}`;
			const shape = props.round === true ? "round" : `rectangle${isRounded.value === true ? " q-btn--rounded" : props.square === true ? " q-btn--square" : ""}`;
			return `q-btn--${design.value} q-btn--${shape}` + (colors !== void 0 ? " " + colors : "") + (isActionable.value === true ? " q-btn--actionable q-focusable q-hoverable" : props.disable === true ? " disabled" : "") + (props.fab === true ? " q-btn--fab" : props.fabMini === true ? " q-btn--fab-mini" : "") + (props.noCaps === true ? " q-btn--no-uppercase" : "") + (props.dense === true ? " q-btn--dense" : "") + (props.stretch === true ? " no-border-radius self-stretch" : "") + (props.glossy === true ? " glossy" : "") + (props.square ? " q-btn--square" : "");
		}),
		style,
		innerClasses: computed(() => alignClass.value + (props.stack === true ? " column" : " row") + (props.noWrap === true ? " no-wrap text-no-wrap" : "") + (props.loading === true ? " q-btn__content--hidden" : "")),
		attributes,
		hasLink,
		linkTag,
		navigateOnClick,
		isActionable
	};
}
//#endregion
//#region node_modules/quasar/src/components/btn/QBtn.js
var { passiveCapture } = listenOpts;
var touchTarget = null, keyboardTarget = null, mouseTarget = null;
var QBtn_default = createComponent({
	name: "QBtn",
	props: {
		...useBtnProps,
		percentage: Number,
		darkPercentage: Boolean,
		onTouchstart: [Function, Array]
	},
	emits: [
		"click",
		"keydown",
		"mousedown",
		"keyup"
	],
	setup(props, { slots, emit }) {
		const { proxy } = getCurrentInstance();
		const { classes, style, innerClasses, attributes, hasLink, linkTag, navigateOnClick, isActionable } = useBtn(props);
		const rootRef = ref(null);
		const blurTargetRef = ref(null);
		let localTouchTargetEl = null, avoidMouseRipple, mouseTimer = null;
		const hasLabel = computed(() => props.label !== void 0 && props.label !== null && props.label !== "");
		const ripple = computed(() => props.disable === true || props.ripple === false ? false : {
			keyCodes: hasLink.value === true ? [13, 32] : [13],
			...props.ripple === true ? {} : props.ripple
		});
		const rippleProps = computed(() => ({ center: props.round }));
		const percentageStyle = computed(() => {
			const val = Math.max(0, Math.min(100, props.percentage));
			return val > 0 ? {
				transition: "transform 0.6s",
				transform: `translateX(${val - 100}%)`
			} : {};
		});
		const onEvents = computed(() => {
			if (props.loading === true) return {
				onMousedown: onLoadingEvt,
				onTouchstart: onLoadingEvt,
				onClick: onLoadingEvt,
				onKeydown: onLoadingEvt,
				onKeyup: onLoadingEvt
			};
			if (isActionable.value === true) {
				const acc = {
					onClick,
					onKeydown,
					onMousedown
				};
				if (proxy.$q.platform.has.touch === true) {
					const suffix = props.onTouchstart !== void 0 ? "" : "Passive";
					acc[`onTouchstart${suffix}`] = onTouchstart;
				}
				return acc;
			}
			return { onClick: stopAndPrevent };
		});
		const nodeProps = computed(() => ({
			ref: rootRef,
			class: "q-btn q-btn-item non-selectable no-outline " + classes.value,
			style: style.value,
			...attributes.value,
			...onEvents.value
		}));
		function onClick(e) {
			if (rootRef.value === null) return;
			if (e !== void 0) {
				if (e.defaultPrevented === true) return;
				const el = document.activeElement;
				if (props.type === "submit" && el !== document.body && rootRef.value.contains(el) === false && el.contains(rootRef.value) === false) {
					if (e.qAvoidFocus !== true) rootRef.value.focus();
					const onClickCleanup = () => {
						document.removeEventListener("keydown", stopAndPrevent, true);
						document.removeEventListener("keyup", onClickCleanup, passiveCapture);
						rootRef.value?.removeEventListener("blur", onClickCleanup, passiveCapture);
					};
					document.addEventListener("keydown", stopAndPrevent, true);
					document.addEventListener("keyup", onClickCleanup, passiveCapture);
					rootRef.value.addEventListener("blur", onClickCleanup, passiveCapture);
				}
			}
			navigateOnClick(e);
		}
		function onKeydown(e) {
			if (rootRef.value === null) return;
			emit("keydown", e);
			if (isKeyCode(e, [13, 32]) === true && keyboardTarget !== rootRef.value) {
				if (keyboardTarget !== null) cleanup();
				if (e.defaultPrevented !== true) {
					if (e.qAvoidFocus !== true) rootRef.value.focus();
					keyboardTarget = rootRef.value;
					rootRef.value.classList.add("q-btn--active");
					document.addEventListener("keyup", onPressEnd, true);
					rootRef.value.addEventListener("blur", onPressEnd, passiveCapture);
				}
				stopAndPrevent(e);
			}
		}
		function onTouchstart(e) {
			if (rootRef.value === null) return;
			emit("touchstart", e);
			if (e.defaultPrevented === true) return;
			if (touchTarget !== rootRef.value) {
				if (touchTarget !== null) cleanup();
				touchTarget = rootRef.value;
				localTouchTargetEl = e.target;
				localTouchTargetEl.addEventListener("touchcancel", onPressEnd, passiveCapture);
				localTouchTargetEl.addEventListener("touchend", onPressEnd, passiveCapture);
			}
			avoidMouseRipple = true;
			if (mouseTimer !== null) clearTimeout(mouseTimer);
			mouseTimer = setTimeout(() => {
				mouseTimer = null;
				avoidMouseRipple = false;
			}, 200);
		}
		function onMousedown(e) {
			if (rootRef.value === null) return;
			e.qSkipRipple = avoidMouseRipple === true;
			emit("mousedown", e);
			if (e.defaultPrevented !== true && mouseTarget !== rootRef.value) {
				if (mouseTarget !== null) cleanup();
				mouseTarget = rootRef.value;
				rootRef.value.classList.add("q-btn--active");
				document.addEventListener("mouseup", onPressEnd, passiveCapture);
			}
		}
		function onPressEnd(e) {
			if (rootRef.value === null) return;
			if (e?.type === "blur" && document.activeElement === rootRef.value) return;
			if (e?.type === "keyup") {
				if (keyboardTarget === rootRef.value && isKeyCode(e, [13, 32]) === true) {
					const evt = new MouseEvent("click", e);
					evt.qKeyEvent = true;
					if (e.defaultPrevented === true) prevent(evt);
					if (e.cancelBubble === true) stop(evt);
					rootRef.value.dispatchEvent(evt);
					stopAndPrevent(e);
					e.qKeyEvent = true;
				}
				emit("keyup", e);
			}
			cleanup();
		}
		function cleanup(destroying) {
			const blurTarget = blurTargetRef.value;
			if (destroying !== true && (touchTarget === rootRef.value || mouseTarget === rootRef.value) && blurTarget !== null && blurTarget !== document.activeElement) {
				blurTarget.setAttribute("tabindex", -1);
				blurTarget.focus();
			}
			if (touchTarget === rootRef.value) {
				if (localTouchTargetEl !== null) {
					localTouchTargetEl.removeEventListener("touchcancel", onPressEnd, passiveCapture);
					localTouchTargetEl.removeEventListener("touchend", onPressEnd, passiveCapture);
				}
				touchTarget = localTouchTargetEl = null;
			}
			if (mouseTarget === rootRef.value) {
				document.removeEventListener("mouseup", onPressEnd, passiveCapture);
				mouseTarget = null;
			}
			if (keyboardTarget === rootRef.value) {
				document.removeEventListener("keyup", onPressEnd, true);
				rootRef.value?.removeEventListener("blur", onPressEnd, passiveCapture);
				keyboardTarget = null;
			}
			rootRef.value?.classList.remove("q-btn--active");
		}
		function onLoadingEvt(evt) {
			stopAndPrevent(evt);
			evt.qSkipRipple = true;
		}
		onBeforeUnmount(() => {
			cleanup(true);
		});
		Object.assign(proxy, { click: (e) => {
			if (isActionable.value === true) onClick(e);
		} });
		return () => {
			let inner = [];
			if (props.icon !== void 0) inner.push(h(QIcon_default, {
				name: props.icon,
				left: props.stack !== true && hasLabel.value === true,
				role: "img"
			}));
			if (hasLabel.value === true) inner.push(h("span", { class: "block" }, [props.label]));
			inner = hMergeSlot(slots.default, inner);
			if (props.iconRight !== void 0 && props.round === false) inner.push(h(QIcon_default, {
				name: props.iconRight,
				right: props.stack !== true && hasLabel.value === true,
				role: "img"
			}));
			const child = [h("span", {
				class: "q-focus-helper",
				ref: blurTargetRef
			})];
			if (props.loading === true && props.percentage !== void 0) child.push(h("span", { class: "q-btn__progress absolute-full overflow-hidden" + (props.darkPercentage === true ? " q-btn__progress--dark" : "") }, [h("span", {
				class: "q-btn__progress-indicator fit block",
				style: percentageStyle.value
			})]));
			child.push(h("span", { class: "q-btn__content text-center col items-center q-anchor--skip " + innerClasses.value }, inner));
			if (props.loading !== null) child.push(h(Transition, { name: "q-transition--fade" }, () => props.loading === true ? [h("span", {
				key: "loading",
				class: "absolute-full flex flex-center"
			}, slots.loading !== void 0 ? slots.loading() : [h(QSpinner_default)])] : null));
			return withDirectives(h(linkTag.value, nodeProps.value, child), [[
				Ripple_default,
				ripple.value,
				void 0,
				rippleProps.value
			]]);
		};
	}
});
//#endregion
export { getBtnDesignAttr as n, Ripple_default as r, QBtn_default as t };
