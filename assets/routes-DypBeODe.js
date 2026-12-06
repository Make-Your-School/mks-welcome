const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MKS_Parts-qF_rURuo.js","assets/_plugin-vue_export-helper-Dl-_tC7C.js","assets/vue.esm-bundler-DaQ8M3zo.js","assets/chunk-f7LOQL_L.js","assets/QBtn-C-65a-uL.js","assets/QIcon-BCP9KNZN.js","assets/render-IMHpzE6H.js","assets/inject-obj-prop-C_1E-dTE.js","assets/QSpinner-q8Rjbt2O.js","assets/use-router-link-BKvkoQ3M.js","assets/Ripple-BUANx5c6.js","assets/event-CZ3cWPqD.js","assets/QCard-BhdpB8Js.js","assets/use-dark-ByG_l8qS.js","assets/QCardSection-3COtoNPj.js","assets/QInput-pWrZIuQX.js","assets/use-key-composition-B3NPCrnF.js","assets/use-id-D8MkW38I.js","assets/Platform-PiWQhvRu.js","assets/debounce-2RQ3xV9X.js","assets/focus-manager-DE17lkI2.js","assets/symbols-lKOm88Pp.js","assets/private.use-form-YUmNbOUv.js","assets/QPage-DIp43ivT.js","assets/vue-router-DI8F5hbi.js","assets/mdContent-D6sqX_Np.js","assets/pinia-BW8ImTCj.js","assets/about-CZkPVGQQ.js","assets/readme-DQHcwzGV.js","assets/MKS_Parts-BMTm1jcY.css","assets/MKS_Tags-CyTDmWmv.js","assets/TagBauteilListe-BlUqd7JV.js","assets/TagBauteilListe-tn0RQdqM.css","assets/MKS_Tags-Byav8agq.css","assets/MKS_Abbr-BrXiz9_j.js","assets/QExpansionItem-CiO1ME1I.js","assets/QItemLabel-CgdJ8w2b.js","assets/QSeparator-BsvJYpql.js","assets/QList-Dc5d7ZpN.js","assets/AboutPage-BPa8oKb1.js","assets/SettingsPage-LbTSojYf.js","assets/use-checkbox-BUGpjq5i.js","assets/QSelect-BywjsR52.js","assets/position-engine-XjXHf5bB.js","assets/nodes-CYg92j_D.js","assets/format-C2446ciI.js","assets/History-CSGJtckg.js","assets/is-DmJudke2.js","assets/MDDemo-DfKzZXVv.js","assets/MDDev-BeqGjDLu.js","assets/parts-meta-BbleH8bx.js","assets/QCheckbox-WdNM_AJQ.js","assets/use-quasar-COCc88Nx.js","assets/parts-meta-B7HlzVRC.css","assets/MainLayout-D8BZrR-7.js","assets/touch-Cdpm6Sy2.js","assets/MainLayout-DRAvO3Ah.css","assets/MKS_Part_Details-BFxOOCv1.js","assets/MKS_Part_Details-7iw0FdPi.css","assets/MKS_Part_SubMarkdownFile-B_2WUXRA.js","assets/MyMarkdown-4CJHLUOC.js","assets/es-CzTDTLdD.js","assets/MKS_Part_SubMarkdownFile-CJ4xuokP.css","assets/MKS_Tag_Details-C9lybuT0.js","assets/ErrorNotFound-DrMqfDIC.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-Chyirnlg.js";
//#region src/router/routes.js
var childrenCommon = [
	{
		title: "Parts",
		icon: "precision_manufacturing",
		path: "/",
		component: () => __vitePreload(() => import("./MKS_Parts-qF_rURuo.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]))
	},
	{
		title: "Tags (WIP)",
		icon: "precision_manufacturing",
		path: "/tags",
		component: () => __vitePreload(() => import("./MKS_Tags-CyTDmWmv.js"), __vite__mapDeps([30,1,2,3,12,13,6,7,14,15,5,16,8,17,18,19,11,20,21,22,23,25,26,27,28,31,32,33])),
		visible: false
	},
	{
		title: "Glossar",
		icon: "precision_manufacturing",
		path: "/abbr/:id?",
		component: () => __vitePreload(() => import("./MKS_Abbr-BrXiz9_j.js"), __vite__mapDeps([34,3,2,12,13,6,7,14,35,5,36,9,11,37,17,18,38,23,21,24])),
		props: true
	},
	{
		title: "About",
		icon: "info",
		path: "about",
		component: () => __vitePreload(() => import("./AboutPage-BPa8oKb1.js"), __vite__mapDeps([39,2,3,23,6,7,21,27]))
	},
	{
		title: "Settings",
		icon: "settings",
		path: "settings",
		component: () => __vitePreload(() => import("./SettingsPage-LbTSojYf.js"), __vite__mapDeps([40,2,3,41,5,6,7,13,22,11,42,36,9,43,18,44,20,16,8,17,19,21,45,46,10,47,23,25,26,27,28])),
		visible: true
	},
	{
		title: "MD-Demo",
		icon: "brush",
		path: "/md-demo",
		component: () => __vitePreload(() => import("./MDDemo-DfKzZXVv.js"), __vite__mapDeps([48,3,2,23,6,7,21])),
		visible: false
	},
	{
		title: "MD-Dev",
		icon: "brush",
		path: "/md-dev",
		component: () => __vitePreload(() => import("./MDDev-BeqGjDLu.js"), __vite__mapDeps([49,2,3,23,6,7,21,28])),
		visible: false
	},
	{
		title: "Parts Meta-Data Table",
		icon: "brush",
		path: "/tools-parts-meta",
		component: () => __vitePreload(() => import("./parts-meta-BbleH8bx.js"), __vite__mapDeps([50,2,3,4,5,6,7,8,9,10,11,51,41,13,22,42,36,43,18,44,20,16,17,19,21,45,46,47,15,38,23,37,52,25,26,27,28,53])),
		visible: false
	}
];
var routes = [{
	path: "/",
	component: () => __vitePreload(() => import("./MainLayout-D8BZrR-7.js"), __vite__mapDeps([54,1,2,3,4,5,6,7,8,9,10,11,36,13,38,55,43,18,44,20,45,46,52,21,56])),
	children: [
		{
			path: "part/:part_name/",
			component: () => __vitePreload(() => import("./MKS_Part_Details-BFxOOCv1.js"), __vite__mapDeps([57,1,2,3,4,5,6,7,8,9,10,11,23,21,24,25,26,27,28,58])),
			props: true
		},
		{
			path: "part/:part_name/:pathMatch(.*.md)+",
			component: () => __vitePreload(() => import("./MKS_Part_SubMarkdownFile-B_2WUXRA.js"), __vite__mapDeps([59,1,60,3,2,61,4,5,6,7,8,9,10,11,23,21,24,25,26,27,28,62])),
			props: true
		},
		{
			path: "part/",
			redirect: "/"
		},
		{
			path: "tag/:tag_name?",
			component: () => __vitePreload(() => import("./MKS_Tag_Details-C9lybuT0.js"), __vite__mapDeps([63,2,3,23,6,7,21,25,26,27,28,31,1,32])),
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
	component: () => __vitePreload(() => import("./ErrorNotFound-DrMqfDIC.js"), __vite__mapDeps([64,2,3,4,5,6,7,8,9,10,11]))
}];
//#endregion
export { routes as n, childrenCommon as t };
