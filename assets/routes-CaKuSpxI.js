const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MKS_Parts-BRpHx2ms.js","assets/_plugin-vue_export-helper-BplhZBOL.js","assets/vue.esm-bundler-CSDxXasc.js","assets/chunk-f7LOQL_L.js","assets/QBtn-CxEEcRwY.js","assets/QIcon-D-CDqjGS.js","assets/render-Cg54Eti2.js","assets/inject-obj-prop-C_1E-dTE.js","assets/QSpinner-BRGPyaBs.js","assets/use-router-link-Be7uufO5.js","assets/Ripple-ikRM9Zod.js","assets/dom-CSW1WDSb.js","assets/event-CZ3cWPqD.js","assets/key-composition-DIAar_b1.js","assets/QCard-B8LKOQsK.js","assets/use-dark-C9mGZ3G2.js","assets/QCardSection-yGabNRMK.js","assets/QInput-BterGQdE.js","assets/use-key-composition-C9MQNwXS.js","assets/use-id-Df6vCxry.js","assets/Platform-3_x3EUk-.js","assets/debounce-2RQ3xV9X.js","assets/focus-manager-Dfh5cz6C.js","assets/symbols-lKOm88Pp.js","assets/private.use-form-BrxOyypr.js","assets/QPage-DCEP-UbS.js","assets/vue-router-ctWEaU81.js","assets/mdContent-boJJ5Vwu.js","assets/pinia-DS1NWXGl.js","assets/about-B4zLdfY-.js","assets/helperFn-CNujrvI2.js","assets/readme-BDd16nXm.js","assets/MKS_Parts-BMTm1jcY.css","assets/MKS_Tags-3wWRGLs2.js","assets/TagBauteilListe-Cv8UhW9K.js","assets/TagBauteilListe-tn0RQdqM.css","assets/MKS_Tags-Byav8agq.css","assets/MKS_Abbr-BXVzitqG.js","assets/QExpansionItem-DDaIvnDk.js","assets/QItemSection-DnLGv-aV.js","assets/QItemLabel-BwdjzPMO.js","assets/QSeparator-CUxT9jpm.js","assets/QList-BvtKb0t2.js","assets/use-meta-KML9tYpJ.js","assets/MKS_Topics-D2Jwpv6f.js","assets/mksTopics-DjKb_mcR.js","assets/AboutPage-ChNXJE-T.js","assets/SettingsPage-DkfzxkGP.js","assets/use-checkbox-iYNIN400.js","assets/position-engine-Bbnfrhkz.js","assets/nodes-CYg92j_D.js","assets/QSelect-BWOdaEsl.js","assets/format-DnEebBae.js","assets/History-B58j8aoj.js","assets/is-DmJudke2.js","assets/MDDemo-DWxmkqUq.js","assets/MDDev-Cj3snPAB.js","assets/parts-meta-t1MDMisy.js","assets/QCheckbox-B8lq2MSI.js","assets/use-quasar-D2ooHVNw.js","assets/parts-meta-B7HlzVRC.css","assets/MainLayout-CEfoyKrF.js","assets/touch-B0GNDzg_.js","assets/MainLayout-DRAvO3Ah.css","assets/MKS_Part_Details-CjeHO_OF.js","assets/MKS_Part_Details-Tv-mxBh2.css","assets/MKS_Part_SubMarkdownFile-QWLW6V6t.js","assets/MyMarkdown-IzVQaedx.js","assets/es-jQdswJua.js","assets/MKS_Part_SubMarkdownFile-DK9GcOc8.css","assets/MKS_Topic_Details-CPMRZfua.js","assets/MKS_Tag_Details-4A3p6RI1.js","assets/ErrorNotFound-MJeju_kX.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-BsSQZHsL.js";
//#region src/router/routes.js
var childrenCommon = [
	{
		title: "Parts",
		icon: "precision_manufacturing",
		path: "/",
		component: () => __vitePreload(() => import("./MKS_Parts-BRpHx2ms.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32]))
	},
	{
		title: "Tags (WIP)",
		icon: "precision_manufacturing",
		path: "/tags",
		component: () => __vitePreload(() => import("./MKS_Tags-3wWRGLs2.js"), __vite__mapDeps([33,1,2,3,14,15,6,7,16,17,18,5,8,19,20,21,12,22,23,24,13,25,27,28,29,30,31,34,35,36])),
		visible: false
	},
	{
		title: "Glossar",
		icon: "precision_manufacturing",
		path: "/abbr/:id?",
		component: () => __vitePreload(() => import("./MKS_Abbr-BXVzitqG.js"), __vite__mapDeps([37,3,2,14,15,6,7,16,38,5,39,9,12,13,40,11,41,19,20,42,25,23,43,26])),
		props: true
	},
	{
		title: "Grundlagen",
		icon: "school",
		path: "/topics",
		component: () => __vitePreload(() => import("./MKS_Topics-D2Jwpv6f.js"), __vite__mapDeps([44,2,3,39,15,9,12,6,7,13,42,25,23,43,20,45,30]))
	},
	{
		title: "About",
		icon: "info",
		path: "about",
		component: () => __vitePreload(() => import("./AboutPage-ChNXJE-T.js"), __vite__mapDeps([46,2,3,25,6,7,23,43,20,29,30]))
	},
	{
		title: "Settings",
		icon: "settings",
		path: "settings",
		component: () => __vitePreload(() => import("./SettingsPage-DkfzxkGP.js"), __vite__mapDeps([47,2,3,48,5,6,7,40,9,11,49,20,12,50,22,13,15,24,51,39,18,8,19,21,23,52,53,10,54,25,43,27,28,29,30,31])),
		visible: true
	},
	{
		title: "MD-Demo",
		icon: "brush",
		path: "/md-demo",
		component: () => __vitePreload(() => import("./MDDemo-DWxmkqUq.js"), __vite__mapDeps([55,3,2,25,6,7,23])),
		visible: false
	},
	{
		title: "MD-Dev",
		icon: "brush",
		path: "/md-dev",
		component: () => __vitePreload(() => import("./MDDev-Cj3snPAB.js"), __vite__mapDeps([56,2,3,25,6,7,23,31])),
		visible: false
	},
	{
		title: "Parts Meta-Data Table",
		icon: "brush",
		path: "/tools-parts-meta",
		component: () => __vitePreload(() => import("./parts-meta-t1MDMisy.js"), __vite__mapDeps([57,2,3,4,5,6,7,8,9,10,11,12,13,58,48,40,49,20,50,22,15,24,51,39,18,19,21,23,52,53,54,17,42,25,41,59,27,28,29,30,31,60])),
		visible: false
	}
];
var routes = [{
	path: "/",
	component: () => __vitePreload(() => import("./MainLayout-CEfoyKrF.js"), __vite__mapDeps([61,1,2,3,4,5,6,7,8,9,10,11,12,13,39,15,40,42,62,20,49,50,22,52,53,59,23,63])),
	children: [
		{
			path: "part/:part_name/",
			component: () => __vitePreload(() => import("./MKS_Part_Details-CjeHO_OF.js"), __vite__mapDeps([64,1,2,3,4,5,6,7,8,9,10,11,12,13,25,23,43,20,26,27,28,29,30,31,65])),
			props: true
		},
		{
			path: "part/:part_name/:pathMatch(.*.md)+",
			component: () => __vitePreload(() => import("./MKS_Part_SubMarkdownFile-QWLW6V6t.js"), __vite__mapDeps([66,1,67,3,2,68,4,5,6,7,8,9,10,11,12,13,25,23,43,20,26,27,28,29,30,31,69])),
			props: true
		},
		{
			path: "part/",
			redirect: "/"
		},
		{
			path: "topics/:topic_name",
			component: () => __vitePreload(() => import("./MKS_Topic_Details-CPMRZfua.js"), __vite__mapDeps([70,2,3,4,5,6,7,8,9,10,11,12,13,25,23,43,20,26,45,30])),
			props: true
		},
		{
			path: "tag/:tag_name?",
			component: () => __vitePreload(() => import("./MKS_Tag_Details-4A3p6RI1.js"), __vite__mapDeps([71,2,3,25,6,7,23,43,20,27,28,29,30,31,34,1,35])),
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
	component: () => __vitePreload(() => import("./ErrorNotFound-MJeju_kX.js"), __vite__mapDeps([72,2,3,4,5,6,7,8,9,10,11,12,13]))
}];
//#endregion
export { routes as n, childrenCommon as t };
