const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MKS_Parts-CvTyQ3w5.js","assets/_plugin-vue_export-helper-NON80aev.js","assets/vue.esm-bundler-CSDxXasc.js","assets/chunk-f7LOQL_L.js","assets/QBtnToggle-C-SuHDCQ.js","assets/QBtn-BKXGr5mP.js","assets/QIcon-CSYxEbUX.js","assets/render-Cg54Eti2.js","assets/inject-obj-prop-C_1E-dTE.js","assets/QSpinner-DGXb-9H_.js","assets/use-router-link-2MNiBzxk.js","assets/dom-CrAIXDxb.js","assets/event-CZ3cWPqD.js","assets/key-composition-DIAar_b1.js","assets/private.use-form-CJXwR9Ln.js","assets/QCard-BFgQl7aU.js","assets/use-dark-DT4oqdmD.js","assets/QCardSection-2lUYGkfN.js","assets/QInput-DlG24Xh6.js","assets/use-key-composition-eyYkI5xj.js","assets/use-id-BauavpRF.js","assets/Platform-3_x3EUk-.js","assets/debounce-2RQ3xV9X.js","assets/focus-manager-CMo6KVMe.js","assets/symbols-lKOm88Pp.js","assets/QPage-Ck1zZKAS.js","assets/vue-router-AN5mYWLL.js","assets/partAlias-DIwKne6G.js","assets/readme-CWf1kvgT.js","assets/helperFn-C91W5F4Z.js","assets/mdContent-CpvbluG0.js","assets/pinia-Bjebch6C.js","assets/LocalStorage-Dui5B8w9.js","assets/about-DHusHNds.js","assets/MKS_Parts-CPfjwff7.css","assets/MKS_Tags-Ck58opmv.js","assets/TagBauteilListe-CwLiAzCm.js","assets/TagBauteilListe-tn0RQdqM.css","assets/MKS_Tags-Byav8agq.css","assets/MKS_Abbr-D3gs1qQV.js","assets/QExpansionItem-CpeWkIPR.js","assets/QItemSection-DJ08HU7r.js","assets/QItemLabel-BoAUCcBv.js","assets/QSeparator-CuEitLxe.js","assets/QList-VRLzZaxm.js","assets/use-meta-KML9tYpJ.js","assets/MKS_Topics-DnrkflVB.js","assets/mksTopics-C6roFrUd.js","assets/AboutPage-Cu1qk424.js","assets/SettingsPage-DjInnl7t.js","assets/use-checkbox-BPJcf5Sk.js","assets/position-engine-C7nuh4SL.js","assets/nodes-CYg92j_D.js","assets/QSelect-C0QLzvet.js","assets/format-DH2bsfgP.js","assets/History-B58j8aoj.js","assets/MDDemo-D04aC11h.js","assets/MDDev-CunbHdFm.js","assets/parts-meta-BiN5defZ.js","assets/QCheckbox-Bu1eAv_Y.js","assets/use-quasar-DD1Pt9ru.js","assets/parts-meta-B7HlzVRC.css","assets/MainLayout-DkEPlfz3.js","assets/touch-C9HRQZRR.js","assets/MainLayout-DqDRZZi7.css","assets/MKS_Part_Details-Bx0t5dFK.js","assets/MKS_Part_Details-wZD2A9KA.css","assets/MKS_Part_SubMarkdownFile-DjfnmvZT.js","assets/MyMarkdown-9HbmX3wG.js","assets/es-vs2ZSwLv.js","assets/MKS_Part_SubMarkdownFile-C0kIV6I3.css","assets/MKS_Topic_Details-1vEFA24I.js","assets/MKS_Tag_Details-B8nLV5x3.js","assets/ErrorNotFound-DuwYU5Mg.js"])))=>i.map(i=>d[i]);
import { r as partNameFromAlias } from "./partAlias-DIwKne6G.js";
import { t as __vitePreload } from "./preload-helper-XKkT_f1l.js";
//#region src/router/routes.js
var teilExists = (to) => {
	if (partNameFromAlias(to.params.alias) === void 0) return {
		name: "NotFound",
		params: { catchAll: to.path.substring(1).split("/") },
		query: to.query,
		hash: to.hash
	};
};
var childrenCommon = [
	{
		title: "Parts",
		icon: "precision_manufacturing",
		path: "/",
		component: () => __vitePreload(() => import("./MKS_Parts-CvTyQ3w5.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34]))
	},
	{
		title: "Tags (WIP)",
		icon: "precision_manufacturing",
		path: "/tags",
		component: () => __vitePreload(() => import("./MKS_Tags-Ck58opmv.js"), __vite__mapDeps([35,1,2,3,15,16,7,8,17,18,19,6,9,20,21,22,12,23,24,14,13,25,36,27,28,29,30,31,32,33,37,38])),
		visible: false
	},
	{
		title: "Glossar",
		icon: "precision_manufacturing",
		path: "/abbr/:id?",
		component: () => __vitePreload(() => import("./MKS_Abbr-D3gs1qQV.js"), __vite__mapDeps([39,3,2,15,16,7,8,17,40,6,41,10,12,13,42,11,43,20,21,44,25,24,45,26])),
		props: true
	},
	{
		title: "Grundlagen",
		icon: "school",
		path: "/topics",
		component: () => __vitePreload(() => import("./MKS_Topics-DnrkflVB.js"), __vite__mapDeps([46,2,3,41,16,10,12,7,8,13,44,25,24,45,21,47,29]))
	},
	{
		title: "About",
		icon: "info",
		path: "about",
		component: () => __vitePreload(() => import("./AboutPage-Cu1qk424.js"), __vite__mapDeps([48,2,3,25,7,8,24,45,21,33,29]))
	},
	{
		title: "Settings",
		icon: "settings",
		path: "settings",
		component: () => __vitePreload(() => import("./SettingsPage-DjInnl7t.js"), __vite__mapDeps([49,2,3,4,5,6,7,8,9,10,11,12,13,14,50,42,51,21,52,23,16,53,31,41,19,20,22,24,54,55,25,45,32,30,33,29,27,28])),
		visible: true
	},
	{
		title: "MD-Demo",
		icon: "brush",
		path: "/md-demo",
		component: () => __vitePreload(() => import("./MDDemo-D04aC11h.js"), __vite__mapDeps([56,3,2,25,7,8,24])),
		visible: false
	},
	{
		title: "MD-Dev",
		icon: "brush",
		path: "/md-dev",
		component: () => __vitePreload(() => import("./MDDev-CunbHdFm.js"), __vite__mapDeps([57,2,3,25,7,8,24,28])),
		visible: false
	},
	{
		title: "Parts Meta-Data Table",
		icon: "brush",
		path: "/tools-parts-meta",
		component: () => __vitePreload(() => import("./parts-meta-BiN5defZ.js"), __vite__mapDeps([58,2,3,31,5,6,7,8,9,10,11,12,13,59,50,42,51,21,52,23,16,14,53,41,19,20,22,24,54,55,18,44,25,43,60,30,32,33,29,27,28,61])),
		visible: false
	}
];
var routes = [{
	path: "/",
	component: () => __vitePreload(() => import("./MainLayout-DkEPlfz3.js"), __vite__mapDeps([62,1,2,3,5,6,7,8,9,10,11,12,13,41,16,42,44,63,21,51,52,23,54,55,60,24,64])),
	children: [
		{
			path: "part/:part_name/",
			component: () => __vitePreload(() => import("./MKS_Part_Details-Bx0t5dFK.js"), __vite__mapDeps([65,1,2,3,5,6,7,8,9,10,11,12,13,25,24,45,21,26,30,31,32,33,29,27,28,66])),
			props: true
		},
		{
			path: "part/:part_name/:pathMatch(.*.md)+",
			component: () => __vitePreload(() => import("./MKS_Part_SubMarkdownFile-DjfnmvZT.js"), __vite__mapDeps([67,1,68,3,2,69,5,6,7,8,9,10,11,12,13,25,24,45,21,26,27,28,29,30,31,32,33,70])),
			props: true
		},
		{
			path: "part/",
			redirect: "/"
		},
		{
			path: "teil/:alias/",
			component: () => __vitePreload(() => import("./MKS_Part_Details-Bx0t5dFK.js"), __vite__mapDeps([65,1,2,3,5,6,7,8,9,10,11,12,13,25,24,45,21,26,30,31,32,33,29,27,28,66])),
			beforeEnter: teilExists,
			props: (route) => ({ part_name: partNameFromAlias(route.params.alias) })
		},
		{
			path: "teil/:alias/:pathMatch(.*.md)+",
			component: () => __vitePreload(() => import("./MKS_Part_SubMarkdownFile-DjfnmvZT.js"), __vite__mapDeps([67,1,68,3,2,69,5,6,7,8,9,10,11,12,13,25,24,45,21,26,27,28,29,30,31,32,33,70])),
			beforeEnter: teilExists,
			props: (route) => ({
				part_name: partNameFromAlias(route.params.alias),
				pathMatch: route.params.pathMatch
			})
		},
		{
			path: "teil/",
			redirect: "/"
		},
		{
			path: "topics/:topic_name",
			component: () => __vitePreload(() => import("./MKS_Topic_Details-1vEFA24I.js"), __vite__mapDeps([71,2,3,5,6,7,8,9,10,11,12,13,25,24,45,21,26,47,29])),
			props: true
		},
		{
			path: "tag/:tag_name?",
			component: () => __vitePreload(() => import("./MKS_Tag_Details-B8nLV5x3.js"), __vite__mapDeps([72,2,3,25,7,8,24,45,21,36,1,27,28,29,30,31,32,12,33,37])),
			props: true
		},
		{
			path: "mks-welcome/:subPath*",
			redirect: (to) => {
				console.log("to", to);
				to.path = to.path.replace("mks-welcome/", "");
				return to;
			}
		},
		...childrenCommon
	]
}, {
	path: "/:catchAll(.*)*",
	name: "NotFound",
	component: () => __vitePreload(() => import("./ErrorNotFound-DuwYU5Mg.js"), __vite__mapDeps([73,2,3,5,6,7,8,9,10,11,12,13]))
}];
//#endregion
export { routes as n, childrenCommon as t };
