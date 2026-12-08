import { E as nextTick, M as onMounted, U as watch, b as getCurrentInstance, d as computed, et as ref, x as h } from "./vue.esm-bundler-CSDxXasc.js";
import { a as hUniqueSlot, i as hSlot, o as createComponent } from "./render-Cg54Eti2.js";
import { d as stopAndPrevent } from "./event-CZ3cWPqD.js";
import { a as isKeyCode } from "./QIcon-DrD298cB.js";
import { l as css, o as vmHasRouter, r as useRouterLinkProps, t as useRouterLink, u as getElement } from "./use-router-link-TGMXFUQ-.js";
import { n as useDarkProps, t as useDark } from "./use-dark-qINv2WvG.js";
//#region node_modules/quasar/src/composables/private.use-model-toggle/use-model-toggle.js
var useModelToggleProps = {
	modelValue: {
		type: Boolean,
		default: null
	},
	"onUpdate:modelValue": [Function, Array]
};
var useModelToggleEmits = [
	"beforeShow",
	"show",
	"beforeHide",
	"hide"
];
function useModelToggle({ showing, canShow, hideOnRouteChange, handleShow, handleHide, processOnMount }) {
	const vm = getCurrentInstance();
	const { props, emit, proxy } = vm;
	let payload;
	function toggle(evt) {
		if (showing.value === true) hide(evt);
		else show(evt);
	}
	function show(evt) {
		if (props.disable === true || evt?.qAnchorHandled === true || canShow !== void 0 && canShow(evt) !== true) return;
		const listener = props["onUpdate:modelValue"] !== void 0;
		if (listener === true && true) {
			emit("update:modelValue", true);
			payload = evt;
			nextTick(() => {
				if (payload === evt) payload = void 0;
			});
		}
		if (props.modelValue === null || listener === false || false) processShow(evt);
	}
	function processShow(evt) {
		if (showing.value === true) return;
		showing.value = true;
		emit("beforeShow", evt);
		if (handleShow !== void 0) handleShow(evt);
		else emit("show", evt);
	}
	function hide(evt) {
		if (props.disable === true) return;
		const listener = props["onUpdate:modelValue"] !== void 0;
		if (listener === true && true) {
			emit("update:modelValue", false);
			payload = evt;
			nextTick(() => {
				if (payload === evt) payload = void 0;
			});
		}
		if (props.modelValue === null || listener === false || false) processHide(evt);
	}
	function processHide(evt) {
		if (showing.value === false) return;
		showing.value = false;
		emit("beforeHide", evt);
		if (handleHide !== void 0) handleHide(evt);
		else emit("hide", evt);
	}
	function processModelChange(val) {
		if (props.disable === true && val === true) {
			if (props["onUpdate:modelValue"] !== void 0) emit("update:modelValue", false);
		} else if (val === true !== showing.value) (val === true ? processShow : processHide)(payload);
	}
	watch(() => props.modelValue, processModelChange);
	if (hideOnRouteChange !== void 0 && vmHasRouter(vm) === true) watch(() => proxy.$route.fullPath, () => {
		if (hideOnRouteChange.value === true && showing.value === true) hide();
	});
	if (processOnMount === true) onMounted(() => {
		processModelChange(props.modelValue);
	});
	const publicMethods = {
		show,
		hide,
		toggle
	};
	Object.assign(proxy, publicMethods);
	return publicMethods;
}
//#endregion
//#region node_modules/quasar/src/utils/scroll/scroll.js
var scrollTargetProp = [Element, String];
var scrollTargets = [
	null,
	document,
	document.body,
	document.scrollingElement,
	document.documentElement
];
function getScrollTarget(el, targetEl) {
	let target = getElement(targetEl);
	if (target === void 0) {
		if (el === void 0 || el === null) return window;
		target = el.closest(".scroll,.scroll-y,.overflow-auto");
	}
	return scrollTargets.includes(target) ? window : target;
}
function getScrollHeight(el) {
	return (el === window ? document.body : el).scrollHeight;
}
function getScrollWidth(el) {
	return (el === window ? document.body : el).scrollWidth;
}
function getVerticalScrollPosition(scrollTarget) {
	return scrollTarget === window ? window.pageYOffset || window.scrollY || document.body.scrollTop || 0 : scrollTarget.scrollTop;
}
function getHorizontalScrollPosition(scrollTarget) {
	return scrollTarget === window ? window.pageXOffset || window.scrollX || document.body.scrollLeft || 0 : scrollTarget.scrollLeft;
}
function animVerticalScrollTo(el, to, duration = 0) {
	const prevTime = arguments[3] === void 0 ? performance.now() : arguments[3];
	const pos = getVerticalScrollPosition(el);
	if (duration <= 0) {
		if (pos !== to) setScroll(el, to);
		return;
	}
	requestAnimationFrame((nowTime) => {
		const frameTime = nowTime - prevTime;
		const newPos = pos + (to - pos) / Math.max(frameTime, duration) * frameTime;
		setScroll(el, newPos);
		if (newPos !== to) animVerticalScrollTo(el, to, duration - frameTime, nowTime);
	});
}
function animHorizontalScrollTo(el, to, duration = 0) {
	const prevTime = arguments[3] === void 0 ? performance.now() : arguments[3];
	const pos = getHorizontalScrollPosition(el);
	if (duration <= 0) {
		if (pos !== to) setHorizontalScroll(el, to);
		return;
	}
	requestAnimationFrame((nowTime) => {
		const frameTime = nowTime - prevTime;
		const newPos = pos + (to - pos) / Math.max(frameTime, duration) * frameTime;
		setHorizontalScroll(el, newPos);
		if (newPos !== to) animHorizontalScrollTo(el, to, duration - frameTime, nowTime);
	});
}
function setScroll(scrollTarget, offset) {
	if (scrollTarget === window) {
		window.scrollTo(window.pageXOffset || window.scrollX || document.body.scrollLeft || 0, offset);
		return;
	}
	scrollTarget.scrollTop = offset;
}
function setHorizontalScroll(scrollTarget, offset) {
	if (scrollTarget === window) {
		window.scrollTo(offset, window.pageYOffset || window.scrollY || document.body.scrollTop || 0);
		return;
	}
	scrollTarget.scrollLeft = offset;
}
function setVerticalScrollPosition(scrollTarget, offset, duration) {
	if (duration) {
		animVerticalScrollTo(scrollTarget, offset, duration);
		return;
	}
	setScroll(scrollTarget, offset);
}
function setHorizontalScrollPosition(scrollTarget, offset, duration) {
	if (duration) {
		animHorizontalScrollTo(scrollTarget, offset, duration);
		return;
	}
	setHorizontalScroll(scrollTarget, offset);
}
var size;
function getScrollbarWidth() {
	if (size !== void 0) return size;
	const inner = document.createElement("p"), outer = document.createElement("div");
	css(inner, {
		width: "100%",
		height: "200px"
	});
	css(outer, {
		position: "absolute",
		top: "0px",
		left: "0px",
		visibility: "hidden",
		width: "200px",
		height: "150px",
		overflow: "hidden"
	});
	outer.appendChild(inner);
	document.body.appendChild(outer);
	const w1 = inner.offsetWidth;
	outer.style.overflow = "scroll";
	let w2 = inner.offsetWidth;
	if (w1 === w2) w2 = outer.clientWidth;
	outer.remove();
	size = w1 - w2;
	return size;
}
function hasScrollbar(el, onY = true) {
	if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
	return onY ? el.scrollHeight > el.clientHeight && (el.classList.contains("scroll") || el.classList.contains("overflow-auto") || ["auto", "scroll"].includes(window.getComputedStyle(el)["overflow-y"])) : el.scrollWidth > el.clientWidth && (el.classList.contains("scroll") || el.classList.contains("overflow-auto") || ["auto", "scroll"].includes(window.getComputedStyle(el)["overflow-x"]));
}
var scroll_default = {
	getScrollTarget,
	getScrollHeight,
	getScrollWidth,
	getVerticalScrollPosition,
	getHorizontalScrollPosition,
	animVerticalScrollTo,
	animHorizontalScrollTo,
	setVerticalScrollPosition,
	setHorizontalScrollPosition,
	getScrollbarWidth,
	hasScrollbar
};
//#endregion
//#region node_modules/quasar/src/components/item/QItem.js
var QItem_default = createComponent({
	name: "QItem",
	props: {
		...useDarkProps,
		...useRouterLinkProps,
		tag: {
			type: String,
			default: "div"
		},
		active: {
			type: Boolean,
			default: null
		},
		clickable: Boolean,
		dense: Boolean,
		insetLevel: Number,
		tabindex: [String, Number],
		focused: Boolean,
		manualFocus: Boolean
	},
	emits: ["click", "keyup"],
	setup(props, { slots, emit }) {
		const { proxy: { $q } } = getCurrentInstance();
		const isDark = useDark(props, $q);
		const { hasLink, linkAttrs, linkClass, linkTag, navigateOnClick } = useRouterLink();
		const rootRef = ref(null);
		const blurTargetRef = ref(null);
		const isActionable = computed(() => props.clickable === true || hasLink.value === true || props.tag === "label");
		const isClickable = computed(() => props.disable !== true && isActionable.value === true);
		const classes = computed(() => "q-item q-item-type row no-wrap" + (props.dense === true ? " q-item--dense" : "") + (isDark.value === true ? " q-item--dark" : "") + (hasLink.value === true && props.active === null ? linkClass.value : props.active === true ? ` q-item--active${props.activeClass !== void 0 ? ` ${props.activeClass}` : ""}` : "") + (props.disable === true ? " disabled" : "") + (isClickable.value === true ? " q-item--clickable q-link cursor-pointer " + (props.manualFocus === true ? "q-manual-focusable" : "q-focusable q-hoverable") + (props.focused === true ? " q-manual-focusable--focused" : "") : ""));
		const style = computed(() => {
			if (props.insetLevel === void 0) return null;
			return { ["padding" + ($q.lang.rtl === true ? "Right" : "Left")]: 16 + props.insetLevel * 56 + "px" };
		});
		function onClick(e) {
			if (isClickable.value === true) {
				if (blurTargetRef.value !== null && e.qAvoidFocus !== true) {
					if (e.qKeyEvent !== true && document.activeElement === rootRef.value) blurTargetRef.value.focus();
					else if (document.activeElement === blurTargetRef.value) rootRef.value.focus();
				}
				navigateOnClick(e);
			}
		}
		function onKeyup(e) {
			if (isClickable.value === true && isKeyCode(e, [13, 32]) === true) {
				stopAndPrevent(e);
				e.qKeyEvent = true;
				const evt = new MouseEvent("click", e);
				evt.qKeyEvent = true;
				rootRef.value.dispatchEvent(evt);
			}
			emit("keyup", e);
		}
		function getContent() {
			const child = hUniqueSlot(slots.default, []);
			if (isClickable.value === true) child.unshift(h("div", {
				class: "q-focus-helper",
				tabindex: -1,
				ref: blurTargetRef
			}));
			return child;
		}
		return () => {
			const data = {
				ref: rootRef,
				class: classes.value,
				style: style.value,
				role: "listitem",
				onClick,
				onKeyup
			};
			if (isClickable.value === true) {
				data.tabindex = props.tabindex || "0";
				Object.assign(data, linkAttrs.value);
			} else if (isActionable.value === true) data["aria-disabled"] = "true";
			return h(linkTag.value, data, getContent());
		};
	}
});
//#endregion
//#region node_modules/quasar/src/components/item/QItemSection.js
var QItemSection_default = createComponent({
	name: "QItemSection",
	props: {
		avatar: Boolean,
		thumbnail: Boolean,
		side: Boolean,
		top: Boolean,
		noWrap: Boolean
	},
	setup(props, { slots }) {
		const classes = computed(() => `q-item__section column q-item__section--${props.avatar === true || props.side === true || props.thumbnail === true ? "side" : "main"}` + (props.top === true ? " q-item__section--top justify-start" : " justify-center") + (props.avatar === true ? " q-item__section--avatar" : "") + (props.thumbnail === true ? " q-item__section--thumbnail" : "") + (props.noWrap === true ? " q-item__section--nowrap" : ""));
		return () => h("div", { class: classes.value }, hSlot(slots.default));
	}
});
//#endregion
//#region node_modules/quasar/src/components/item/QItemLabel.js
var QItemLabel_default = createComponent({
	name: "QItemLabel",
	props: {
		overline: Boolean,
		caption: Boolean,
		header: Boolean,
		lines: [Number, String]
	},
	setup(props, { slots }) {
		const parsedLines = computed(() => parseInt(props.lines, 10));
		const classes = computed(() => "q-item__label" + (props.overline === true ? " q-item__label--overline text-overline" : "") + (props.caption === true ? " q-item__label--caption text-caption" : "") + (props.header === true ? " q-item__label--header" : "") + (parsedLines.value === 1 ? " ellipsis" : ""));
		const style = computed(() => props.lines !== void 0 && parsedLines.value > 1 ? {
			overflow: "hidden",
			display: "-webkit-box",
			"-webkit-box-orient": "vertical",
			"-webkit-line-clamp": parsedLines.value
		} : null);
		return () => h("div", {
			style: style.value,
			class: classes.value
		}, hSlot(slots.default));
	}
});
//#endregion
export { getScrollTarget as a, hasScrollbar as c, useModelToggle as d, useModelToggleEmits as f, getHorizontalScrollPosition as i, scrollTargetProp as l, QItemSection_default as n, getScrollbarWidth as o, useModelToggleProps as p, QItem_default as r, getVerticalScrollPosition as s, QItemLabel_default as t, scroll_default as u };
