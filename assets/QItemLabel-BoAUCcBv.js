import { E as nextTick, M as onMounted, U as watch, b as getCurrentInstance, d as computed, x as h } from "./vue.esm-bundler-CSDxXasc.js";
import { i as hSlot, o as createComponent } from "./render-Cg54Eti2.js";
import { n as css, r as getElement } from "./dom-CrAIXDxb.js";
import { o as vmHasRouter } from "./use-router-link-2MNiBzxk.js";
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
export { getVerticalScrollPosition as a, scroll_default as c, useModelToggleProps as d, getScrollbarWidth as i, useModelToggle as l, getHorizontalScrollPosition as n, hasScrollbar as o, getScrollTarget as r, scrollTargetProp as s, QItemLabel_default as t, useModelToggleEmits as u };
