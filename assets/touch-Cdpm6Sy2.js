import { A as onMounted, D as onBeforeUnmount, Q as ref, V as watch, l as computed, t as Transition, v as getCurrentInstance, w as nextTick, y as h } from "./vue.esm-bundler-DaQ8M3zo.js";
import { r as isRuntimeSsrPreHydration } from "./Platform-PiWQhvRu.js";
import { i as hSlot, o as createComponent } from "./render-IMHpzE6H.js";
import { a as listenOpts, d as stopAndPrevent, n as cleanEvt, o as noop, t as addEvt } from "./event-CZ3cWPqD.js";
import { _ as clearSelection, a as addClickOutside, c as useTick, d as usePortal, g as useAnchorStaticProps, i as validatePosition, l as useTransition, m as useAnchor, n as setPosition, o as removeClickOutside, p as useScrollTarget, r as validateOffset, s as useTimeout, t as parsePosition, u as useTransitionProps } from "./position-engine-XjXHf5bB.js";
import { a as getScrollTarget, d as useModelToggle, f as useModelToggleEmits, l as scrollTargetProp, p as useModelToggleProps } from "./QItemLabel-CgdJ8w2b.js";
//#region node_modules/quasar/src/components/tooltip/QTooltip.js
var QTooltip_default = createComponent({
	name: "QTooltip",
	inheritAttrs: false,
	props: {
		...useAnchorStaticProps,
		...useModelToggleProps,
		...useTransitionProps,
		maxHeight: {
			type: String,
			default: null
		},
		maxWidth: {
			type: String,
			default: null
		},
		transitionShow: {
			...useTransitionProps.transitionShow,
			default: "jump-down"
		},
		transitionHide: {
			...useTransitionProps.transitionHide,
			default: "jump-up"
		},
		anchor: {
			type: String,
			default: "bottom middle",
			validator: validatePosition
		},
		self: {
			type: String,
			default: "top middle",
			validator: validatePosition
		},
		offset: {
			type: Array,
			default: () => [14, 14],
			validator: validateOffset
		},
		scrollTarget: scrollTargetProp,
		delay: {
			type: Number,
			default: 0
		},
		hideDelay: {
			type: Number,
			default: 0
		},
		persistent: Boolean
	},
	emits: [...useModelToggleEmits],
	setup(props, { slots, emit, attrs }) {
		let unwatchPosition, observer;
		const vm = getCurrentInstance();
		const { proxy: { $q } } = vm;
		const innerRef = ref(null);
		const showing = ref(false);
		const anchorOrigin = computed(() => parsePosition(props.anchor, $q.lang.rtl));
		const selfOrigin = computed(() => parsePosition(props.self, $q.lang.rtl));
		const hideOnRouteChange = computed(() => props.persistent !== true);
		const { registerTick, removeTick } = useTick();
		const { registerTimeout } = useTimeout();
		const { transitionProps, transitionStyle } = useTransition(props);
		const { localScrollTarget, changeScrollEvent, unconfigureScrollTarget } = useScrollTarget(props, configureScrollTarget);
		const { anchorEl, canShow, anchorEvents } = useAnchor({
			showing,
			configureAnchorEl
		});
		const { show, hide } = useModelToggle({
			showing,
			canShow,
			handleShow,
			handleHide,
			hideOnRouteChange,
			processOnMount: true
		});
		Object.assign(anchorEvents, {
			delayShow,
			delayHide
		});
		const { showPortal, hidePortal, renderPortal } = usePortal(vm, innerRef, renderPortalContent, "tooltip");
		if ($q.platform.is.mobile === true) {
			const clickOutsideProps = {
				anchorEl,
				innerRef,
				onClickOutside(e) {
					hide(e);
					if (e.target.classList.contains("q-dialog__backdrop")) stopAndPrevent(e);
					return true;
				}
			};
			watch(computed(() => props.modelValue === null && props.persistent !== true && showing.value === true), (val) => {
				(val === true ? addClickOutside : removeClickOutside)(clickOutsideProps);
			});
			onBeforeUnmount(() => {
				removeClickOutside(clickOutsideProps);
			});
		}
		function handleShow(evt) {
			showPortal();
			registerTick(() => {
				observer = new MutationObserver(() => updatePosition());
				observer.observe(innerRef.value, {
					attributes: false,
					childList: true,
					characterData: true,
					subtree: true
				});
				updatePosition();
				configureScrollTarget();
			});
			if (unwatchPosition === void 0) unwatchPosition = watch(() => $q.screen.width + "|" + $q.screen.height + "|" + props.self + "|" + props.anchor + "|" + $q.lang.rtl, updatePosition);
			registerTimeout(() => {
				showPortal(true);
				emit("show", evt);
			}, props.transitionDuration);
		}
		function handleHide(evt) {
			removeTick();
			hidePortal();
			anchorCleanup();
			registerTimeout(() => {
				hidePortal(true);
				emit("hide", evt);
			}, props.transitionDuration);
		}
		function anchorCleanup() {
			if (observer !== void 0) {
				observer.disconnect();
				observer = void 0;
			}
			if (unwatchPosition !== void 0) {
				unwatchPosition();
				unwatchPosition = void 0;
			}
			unconfigureScrollTarget();
			cleanEvt(anchorEvents, "tooltipTemp");
		}
		function updatePosition() {
			setPosition({
				targetEl: innerRef.value,
				offset: props.offset,
				anchorEl: anchorEl.value,
				anchorOrigin: anchorOrigin.value,
				selfOrigin: selfOrigin.value,
				maxHeight: props.maxHeight,
				maxWidth: props.maxWidth
			});
		}
		function delayShow(evt) {
			if ($q.platform.is.mobile === true) {
				clearSelection();
				document.body.classList.add("non-selectable");
				const target = anchorEl.value;
				addEvt(anchorEvents, "tooltipTemp", [
					"touchmove",
					"touchcancel",
					"touchend",
					"click"
				].map((e) => [
					target,
					e,
					"delayHide",
					"passiveCapture"
				]));
			}
			registerTimeout(() => {
				show(evt);
			}, props.delay);
		}
		function delayHide(evt) {
			if ($q.platform.is.mobile === true) {
				cleanEvt(anchorEvents, "tooltipTemp");
				clearSelection();
				setTimeout(() => {
					document.body.classList.remove("non-selectable");
				}, 10);
			}
			registerTimeout(() => {
				hide(evt);
			}, props.hideDelay);
		}
		function configureAnchorEl() {
			if (props.noParentEvent === true || anchorEl.value === null) return;
			addEvt(anchorEvents, "anchor", $q.platform.is.mobile === true ? [[
				anchorEl.value,
				"touchstart",
				"delayShow",
				"passive"
			]] : [[
				anchorEl.value,
				"mouseenter",
				"delayShow",
				"passive"
			], [
				anchorEl.value,
				"mouseleave",
				"delayHide",
				"passive"
			]]);
		}
		function configureScrollTarget() {
			if (anchorEl.value !== null || props.scrollTarget !== void 0) {
				localScrollTarget.value = getScrollTarget(anchorEl.value, props.scrollTarget);
				const fn = props.noParentEvent === true ? updatePosition : hide;
				changeScrollEvent(localScrollTarget.value, fn);
			}
		}
		function getTooltipContent() {
			return showing.value === true ? h("div", {
				...attrs,
				ref: innerRef,
				class: ["q-tooltip q-tooltip--style q-position-engine no-pointer-events", attrs.class],
				style: [attrs.style, transitionStyle.value],
				role: "tooltip"
			}, hSlot(slots.default)) : null;
		}
		function renderPortalContent() {
			return h(Transition, transitionProps.value, getTooltipContent);
		}
		onBeforeUnmount(anchorCleanup);
		Object.assign(vm.proxy, { updatePosition });
		return renderPortal;
	}
});
//#endregion
//#region node_modules/quasar/src/composables/use-hydration/use-hydration.js
function useHydration() {
	const isHydrated = ref(!isRuntimeSsrPreHydration.value);
	if (isHydrated.value === false) onMounted(() => {
		isHydrated.value = true;
	});
	return { isHydrated };
}
//#endregion
//#region node_modules/quasar/src/components/resize-observer/QResizeObserver.js
var hasObserver = typeof ResizeObserver !== "undefined";
var resizeProps = hasObserver === true ? {} : {
	style: "display:block;position:absolute;top:0;left:0;right:0;bottom:0;height:100%;width:100%;overflow:hidden;pointer-events:none;z-index:-1;",
	url: "about:blank"
};
var QResizeObserver_default = createComponent({
	name: "QResizeObserver",
	props: { debounce: {
		type: [String, Number],
		default: 100
	} },
	emits: ["resize"],
	setup(props, { emit }) {
		let timer = null, targetEl, size = {
			width: -1,
			height: -1
		};
		function trigger(immediately) {
			if (immediately === true || props.debounce === 0 || props.debounce === "0") emitEvent();
			else if (timer === null) timer = setTimeout(emitEvent, props.debounce);
		}
		function emitEvent() {
			if (timer !== null) {
				clearTimeout(timer);
				timer = null;
			}
			if (targetEl) {
				const { offsetWidth: width, offsetHeight: height } = targetEl;
				if (width !== size.width || height !== size.height) {
					size = {
						width,
						height
					};
					emit("resize", size);
				}
			}
		}
		const { proxy } = getCurrentInstance();
		proxy.trigger = trigger;
		if (hasObserver === true) {
			let observer;
			const init = (stop) => {
				targetEl = proxy.$el.parentNode;
				if (targetEl) {
					observer = new ResizeObserver(trigger);
					observer.observe(targetEl);
					emitEvent();
				} else if (stop !== true) nextTick(() => {
					init(true);
				});
			};
			onMounted(() => {
				init();
			});
			onBeforeUnmount(() => {
				if (timer !== null) clearTimeout(timer);
				if (observer !== void 0) {
					if (observer.disconnect !== void 0) observer.disconnect();
					else if (targetEl) observer.unobserve(targetEl);
				}
			});
			return noop;
		} else {
			const { isHydrated } = useHydration();
			let curDocView;
			function cleanup() {
				if (timer !== null) {
					clearTimeout(timer);
					timer = null;
				}
				if (curDocView !== void 0) {
					if (curDocView.removeEventListener !== void 0) curDocView.removeEventListener("resize", trigger, listenOpts.passive);
					curDocView = void 0;
				}
			}
			function onObjLoad() {
				cleanup();
				if (targetEl?.contentDocument) {
					curDocView = targetEl.contentDocument.defaultView;
					curDocView.addEventListener("resize", trigger, listenOpts.passive);
					emitEvent();
				}
			}
			onMounted(() => {
				nextTick(() => {
					targetEl = proxy.$el;
					if (targetEl) onObjLoad();
				});
			});
			onBeforeUnmount(cleanup);
			return () => {
				if (isHydrated.value === true) return h("object", {
					class: "q--avoid-card-border",
					style: resizeProps.style,
					tabindex: -1,
					type: "text/html",
					data: resizeProps.url,
					"aria-hidden": "true",
					onLoad: onObjLoad
				});
			};
		}
	}
});
//#endregion
//#region node_modules/quasar/src/utils/private.touch/touch.js
var modifiersAll = {
	left: true,
	right: true,
	up: true,
	down: true,
	horizontal: true,
	vertical: true
};
var directionList = Object.keys(modifiersAll);
modifiersAll.all = true;
function getModifierDirections(mod) {
	const dir = {};
	for (const direction of directionList) if (mod[direction] === true) dir[direction] = true;
	if (Object.keys(dir).length === 0) return modifiersAll;
	if (dir.horizontal === true) dir.left = dir.right = true;
	else if (dir.left === true && dir.right === true) dir.horizontal = true;
	if (dir.vertical === true) dir.up = dir.down = true;
	else if (dir.up === true && dir.down === true) dir.vertical = true;
	if (dir.horizontal === true && dir.vertical === true) dir.all = true;
	return dir;
}
var avoidNodeNamesList = ["INPUT", "TEXTAREA"];
function shouldStart(evt, ctx) {
	return ctx.event === void 0 && evt.target !== void 0 && evt.target.draggable !== true && typeof ctx.handler === "function" && avoidNodeNamesList.includes(evt.target.nodeName.toUpperCase()) === false && (evt.qClonedBy === void 0 || evt.qClonedBy.indexOf(ctx.uid) === -1);
}
//#endregion
export { QTooltip_default as i, shouldStart as n, QResizeObserver_default as r, getModifierDirections as t };
