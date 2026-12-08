const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MKS_Parts-J_wS3Ip-.js","assets/_plugin-vue_export-helper-Dl-_tC7C.js","assets/vue.esm-bundler-CSDxXasc.js","assets/chunk-f7LOQL_L.js","assets/QBtn-Bm0UsmL6.js","assets/QIcon-DrD298cB.js","assets/render-Cg54Eti2.js","assets/inject-obj-prop-C_1E-dTE.js","assets/QSpinner-CeqjojFr.js","assets/use-router-link-TGMXFUQ-.js","assets/Ripple-DuuFUtnk.js","assets/event-CZ3cWPqD.js","assets/QCard-BEiHez3V.js","assets/use-dark-qINv2WvG.js","assets/QCardSection-DsMvWeHH.js","assets/QInput-C1UMc0Cy.js","assets/use-key-composition-DONFfR7C.js","assets/use-id-DSYYIzRb.js","assets/Platform-3_x3EUk-.js","assets/debounce-2RQ3xV9X.js","assets/focus-manager-CCRkHNDL.js","assets/symbols-lKOm88Pp.js","assets/private.use-form-Cp_Z2tvc.js","assets/QPage-6b-wnmmC.js","assets/vue-router-AN5mYWLL.js","assets/mdContent-B7vufYhZ.js","assets/pinia-8J74ym7N.js","assets/about-jjjW29aI.js","assets/readme-Cc2ZrN19.js","assets/MKS_Parts-BMTm1jcY.css","assets/MKS_Tags-CNYienOn.js","assets/TagBauteilListe-BOWSP9pp.js","assets/TagBauteilListe-tn0RQdqM.css","assets/MKS_Tags-Byav8agq.css","assets/MKS_Abbr-CmBLH7xx.js","assets/QExpansionItem-amvQYbOq.js","assets/QItemLabel-C0rz_RdU.js","assets/QSeparator-DjEpbFzs.js","assets/QList-D-DePiRf.js","assets/AboutPage-CdHlqLzD.js","assets/SettingsPage-6tSFQXet.js","assets/use-checkbox-DBC3XhwM.js","assets/position-engine-BG35obL2.js","assets/nodes-CYg92j_D.js","assets/QSelect-BWMpVXIN.js","assets/format-DbgAkxZc.js","assets/History-B58j8aoj.js","assets/is-DmJudke2.js","assets/MDDemo-YCB2k11d.js","assets/MDDev-xL8K_7fT.js","assets/parts-meta-D8ZYJ1A1.js","assets/QCheckbox-rb6WKN8l.js","assets/use-quasar-B-68WCfh.js","assets/parts-meta-B7HlzVRC.css","assets/MainLayout-DLKSe346.js","assets/touch-DxF6ZnBj.js","assets/MainLayout-DRAvO3Ah.css","assets/MKS_Part_Details-Bfqm9C3K.js","assets/MKS_Part_Details-TH_-KAtF.css","assets/MKS_Part_SubMarkdownFile-Dt6PF5le.js","assets/MyMarkdown-pwRIS9Qh.js","assets/es-CzTDTLdD.js","assets/MKS_Part_SubMarkdownFile-CJ4xuokP.css","assets/MKS_Tag_Details-BagEwAwh.js","assets/ErrorNotFound-DmpMWojl.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-Chyirnlg.js";
//#region src/router/routes.js
var childrenCommon = [
	{
		title: "Parts",
		icon: "precision_manufacturing",
		path: "/",
		component: () => __vitePreload(() => import("./MKS_Parts-J_wS3Ip-.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]))
	},
	{
		title: "Tags (WIP)",
		icon: "precision_manufacturing",
		path: "/tags",
		component: () => __vitePreload(() => import("./MKS_Tags-CNYienOn.js"), __vite__mapDeps([30,1,2,3,12,13,6,7,14,15,5,16,8,17,18,19,11,20,21,22,23,25,26,27,28,31,32,33])),
		visible: false
	},
	{
		title: "Glossar",
		icon: "precision_manufacturing",
		path: "/abbr/:id?",
		component: () => __vitePreload(() => import("./MKS_Abbr-CmBLH7xx.js"), __vite__mapDeps([34,3,2,12,13,6,7,14,35,5,36,9,11,37,17,18,38,23,21,24])),
		props: true
	},
	{
		title: "About",
		icon: "info",
		path: "about",
		component: () => __vitePreload(() => import("./AboutPage-CdHlqLzD.js"), __vite__mapDeps([39,2,3,23,6,7,21,27]))
	},
	{
		title: "Settings",
		icon: "settings",
		path: "settings",
		component: () => __vitePreload(() => import("./SettingsPage-6tSFQXet.js"), __vite__mapDeps([40,2,3,41,5,6,7,36,13,9,11,42,18,43,20,22,44,16,8,17,19,21,45,46,10,47,23,25,26,27,28])),
		visible: true
	},
	{
		title: "MD-Demo",
		icon: "brush",
		path: "/md-demo",
		component: () => __vitePreload(() => import("./MDDemo-YCB2k11d.js"), __vite__mapDeps([48,3,2,23,6,7,21])),
		visible: false
	},
	{
		title: "MD-Dev",
		icon: "brush",
		path: "/md-dev",
		component: () => __vitePreload(() => import("./MDDev-xL8K_7fT.js"), __vite__mapDeps([49,2,3,23,6,7,21,28])),
		visible: false
	},
	{
		title: "Parts Meta-Data Table",
		icon: "brush",
		path: "/tools-parts-meta",
		component: () => __vitePreload(() => import("./parts-meta-D8ZYJ1A1.js"), __vite__mapDeps([50,2,3,4,5,6,7,8,9,10,11,51,41,36,13,42,18,43,20,22,44,16,17,19,21,45,46,47,15,38,23,37,52,25,26,27,28,53])),
		visible: false
	}
];
var routes = [{
	path: "/",
	component: () => __vitePreload(() => import("./MainLayout-DLKSe346.js"), __vite__mapDeps([54,1,2,3,4,5,6,7,8,9,10,11,36,13,38,55,18,42,43,20,45,46,52,21,56])),
	children: [
		{
			path: "part/:part_name/",
			component: () => __vitePreload(() => import("./MKS_Part_Details-Bfqm9C3K.js"), __vite__mapDeps([57,1,2,3,4,5,6,7,8,9,10,11,23,21,24,25,26,27,28,58])),
			props: true
		},
		{
			path: "part/:part_name/:pathMatch(.*.md)+",
			component: () => __vitePreload(() => import("./MKS_Part_SubMarkdownFile-Dt6PF5le.js"), __vite__mapDeps([59,1,60,3,2,61,4,5,6,7,8,9,10,11,23,21,24,25,26,27,28,62])),
			props: true
		},
		{
			path: "part/",
			redirect: "/"
		},
		{
			path: "tag/:tag_name?",
			component: () => __vitePreload(() => import("./MKS_Tag_Details-BagEwAwh.js"), __vite__mapDeps([63,2,3,23,6,7,21,25,26,27,28,31,1,32])),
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
	component: () => __vitePreload(() => import("./ErrorNotFound-DmpMWojl.js"), __vite__mapDeps([64,2,3,4,5,6,7,8,9,10,11]))
}];
//#endregion
export { routes as n, childrenCommon as t };
