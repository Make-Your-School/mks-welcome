const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MKS_Parts-CyVdIvD2.js","assets/_plugin-vue_export-helper-DYah3zau.js","assets/vue.esm-bundler-CSDxXasc.js","assets/chunk-f7LOQL_L.js","assets/QBtnToggle-B2aljzWd.js","assets/QBtn-BKXGr5mP.js","assets/QIcon-CSYxEbUX.js","assets/render-Cg54Eti2.js","assets/inject-obj-prop-C_1E-dTE.js","assets/QSpinner-DGXb-9H_.js","assets/use-router-link-2MNiBzxk.js","assets/dom-CrAIXDxb.js","assets/event-CZ3cWPqD.js","assets/key-composition-DIAar_b1.js","assets/private.use-form-BwMdmN5p.js","assets/QCard-B1O7YFY3.js","assets/use-dark-C7NYa8pM.js","assets/QCardSection-CZdQnv1s.js","assets/QInput-kgh92h3Q.js","assets/use-key-composition-DNnC-XtD.js","assets/use-id-B3jSh0El.js","assets/Platform-3_x3EUk-.js","assets/debounce-2RQ3xV9X.js","assets/focus-manager-DHMOam6j.js","assets/symbols-lKOm88Pp.js","assets/QPage-BuRa0LBk.js","assets/vue-router-AN5mYWLL.js","assets/partAlias-sG4h8Sb1.js","assets/readme-CWf1kvgT.js","assets/helperFn-C91W5F4Z.js","assets/mdContent-CR0_OJ-m.js","assets/pinia-Bjebch6C.js","assets/LocalStorage-Dui5B8w9.js","assets/about-BYF5J3W4.js","assets/MKS_Parts-CFEdJ35G.css","assets/MKS_Tags-Cu2oWnrf.js","assets/TagBauteilListe-DMCVN-tR.js","assets/TagBauteilListe-tn0RQdqM.css","assets/MKS_Tags-Byav8agq.css","assets/MKS_Abbr-Dfmta_ng.js","assets/QExpansionItem-B496g5v3.js","assets/QItemSection-DzJIpWLK.js","assets/QItemLabel-BJM0LTbo.js","assets/QSeparator-B73XO-kj.js","assets/QList-D3f03FFx.js","assets/use-meta-KML9tYpJ.js","assets/MKS_Topics-DGTY_7Dd.js","assets/mksTopics-LUMCkC7Q.js","assets/AboutPage-Bsi8-qVl.js","assets/SettingsPage-B5_62joD.js","assets/use-checkbox-B0bdWyDS.js","assets/position-engine-YA2JtFN1.js","assets/nodes-CYg92j_D.js","assets/QSelect-DftG_FAW.js","assets/format-B8ALdySy.js","assets/History-B58j8aoj.js","assets/MDDemo-DIkV4p-f.js","assets/MDDev-BzDwwPy_.js","assets/parts-meta-BwTfQoo_.js","assets/QCheckbox-DMUh7qOU.js","assets/use-quasar-Cw5zFuPp.js","assets/parts-meta-B7HlzVRC.css","assets/MainLayout-CPLV171P.js","assets/touch-CxhEH3TH.js","assets/MainLayout-DqDRZZi7.css","assets/MKS_Part_Details-CAndi1Ct.js","assets/MKS_Part_Details-wZD2A9KA.css","assets/MKS_Part_SubMarkdownFile-BXHK_pXf.js","assets/MyMarkdown-C2SZbVD6.js","assets/es-vs2ZSwLv.js","assets/MKS_Part_SubMarkdownFile-C0kIV6I3.css","assets/MKS_Topic_Details-CXY1TBgB.js","assets/MKS_Tag_Details-DB0nT-Zg.js","assets/ErrorNotFound-BdbdfTwv.js"])))=>i.map(i=>d[i]);
import { r as partNameFromAlias } from "./partAlias-sG4h8Sb1.js";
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
		component: () => __vitePreload(() => import("./MKS_Parts-CyVdIvD2.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34]))
	},
	{
		title: "Tags (WIP)",
		icon: "precision_manufacturing",
		path: "/tags",
		component: () => __vitePreload(() => import("./MKS_Tags-Cu2oWnrf.js"), __vite__mapDeps([35,1,2,3,15,16,7,8,17,18,19,6,9,20,21,22,12,23,24,14,13,25,36,27,28,29,30,31,32,33,37,38])),
		visible: false
	},
	{
		title: "Glossar",
		icon: "precision_manufacturing",
		path: "/abbr/:id?",
		component: () => __vitePreload(() => import("./MKS_Abbr-Dfmta_ng.js"), __vite__mapDeps([39,3,2,15,16,7,8,17,40,6,41,10,12,13,42,11,43,20,21,44,25,24,45,26])),
		props: true
	},
	{
		title: "Grundlagen",
		icon: "school",
		path: "/topics",
		component: () => __vitePreload(() => import("./MKS_Topics-DGTY_7Dd.js"), __vite__mapDeps([46,2,3,41,16,10,12,7,8,13,44,25,24,45,21,47,29]))
	},
	{
		title: "About",
		icon: "info",
		path: "about",
		component: () => __vitePreload(() => import("./AboutPage-Bsi8-qVl.js"), __vite__mapDeps([48,2,3,25,7,8,24,45,21,33,29]))
	},
	{
		title: "Settings",
		icon: "settings",
		path: "settings",
		component: () => __vitePreload(() => import("./SettingsPage-B5_62joD.js"), __vite__mapDeps([49,2,3,4,5,6,7,8,9,10,11,12,13,14,50,42,51,21,52,23,16,53,31,41,19,20,22,24,54,55,25,45,30,32,33,29,27,28])),
		visible: true
	},
	{
		title: "MD-Demo",
		icon: "brush",
		path: "/md-demo",
		component: () => __vitePreload(() => import("./MDDemo-DIkV4p-f.js"), __vite__mapDeps([56,3,2,25,7,8,24])),
		visible: false
	},
	{
		title: "MD-Dev",
		icon: "brush",
		path: "/md-dev",
		component: () => __vitePreload(() => import("./MDDev-BzDwwPy_.js"), __vite__mapDeps([57,2,3,25,7,8,24,28])),
		visible: false
	},
	{
		title: "Parts Meta-Data Table",
		icon: "brush",
		path: "/tools-parts-meta",
		component: () => __vitePreload(() => import("./parts-meta-BwTfQoo_.js"), __vite__mapDeps([58,2,3,31,5,6,7,8,9,10,11,12,13,59,50,42,51,21,52,23,16,14,53,41,19,20,22,24,54,55,18,44,25,43,60,30,32,33,29,27,28,61])),
		visible: false
	}
];
var routes = [{
	path: "/",
	component: () => __vitePreload(() => import("./MainLayout-CPLV171P.js"), __vite__mapDeps([62,1,2,3,5,6,7,8,9,10,11,12,13,41,16,42,44,63,21,51,52,23,54,55,60,24,64])),
	children: [
		{
			path: "part/:part_name/",
			component: () => __vitePreload(() => import("./MKS_Part_Details-CAndi1Ct.js"), __vite__mapDeps([65,1,2,3,5,6,7,8,9,10,11,12,13,25,24,45,21,26,30,31,32,33,29,27,28,66])),
			props: true
		},
		{
			path: "part/:part_name/:pathMatch(.*.md)+",
			component: () => __vitePreload(() => import("./MKS_Part_SubMarkdownFile-BXHK_pXf.js"), __vite__mapDeps([67,1,68,3,2,69,5,6,7,8,9,10,11,12,13,25,24,45,21,26,27,28,29,30,31,32,33,70])),
			props: true
		},
		{
			path: "part/",
			redirect: "/"
		},
		{
			path: "teil/:alias/",
			component: () => __vitePreload(() => import("./MKS_Part_Details-CAndi1Ct.js"), __vite__mapDeps([65,1,2,3,5,6,7,8,9,10,11,12,13,25,24,45,21,26,30,31,32,33,29,27,28,66])),
			beforeEnter: teilExists,
			props: (route) => ({ part_name: partNameFromAlias(route.params.alias) })
		},
		{
			path: "teil/:alias/:pathMatch(.*.md)+",
			component: () => __vitePreload(() => import("./MKS_Part_SubMarkdownFile-BXHK_pXf.js"), __vite__mapDeps([67,1,68,3,2,69,5,6,7,8,9,10,11,12,13,25,24,45,21,26,27,28,29,30,31,32,33,70])),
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
			component: () => __vitePreload(() => import("./MKS_Topic_Details-CXY1TBgB.js"), __vite__mapDeps([71,2,3,5,6,7,8,9,10,11,12,13,25,24,45,21,26,47,29])),
			props: true
		},
		{
			path: "tag/:tag_name?",
			component: () => __vitePreload(() => import("./MKS_Tag_Details-DB0nT-Zg.js"), __vite__mapDeps([72,2,3,25,7,8,24,45,21,36,1,27,28,29,30,31,32,12,33,37])),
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
	component: () => __vitePreload(() => import("./ErrorNotFound-BdbdfTwv.js"), __vite__mapDeps([73,2,3,5,6,7,8,9,10,11,12,13]))
}];
//#endregion
export { routes as n, childrenCommon as t };
