const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MKS_Parts-D2TqUzh2.js","assets/_plugin-vue_export-helper-CdNuS8Yy.js","assets/vue.esm-bundler-DkjeOeAQ.js","assets/chunk-C0u3WHrm.js","assets/dist-u9SxfPhV.js","assets/QBtn-Cxb-nNAi.js","assets/QIcon-BIe_yU5L.js","assets/render-AG-3FfQy.js","assets/inject-obj-prop-B-maADS4.js","assets/QSpinner-BzjnrJdX.js","assets/use-router-link-oO85CU3w.js","assets/Ripple-BM5OJHES.js","assets/event-JAmtdkur.js","assets/QCard-DY6DvjGf.js","assets/use-dark-GzVd-O0F.js","assets/QCardSection-IxNIOasy.js","assets/QInput-0eJ3jzyt.js","assets/use-key-composition-D80-JC-J.js","assets/use-id-B2Mbx2XX.js","assets/Platform-Hxr0V5Kb.js","assets/debounce-xC9d6Tps.js","assets/focus-manager-CCRkHNDL.js","assets/symbols-CTfU4lpL.js","assets/private.use-form-nyotIxwu.js","assets/QPage-CsQ7X6x1.js","assets/vue-router-Qur6I4AB.js","assets/mdContent-DwFOMMV0.js","assets/pinia-Bw6b9yUJ.js","assets/about-BHhrY16q.js","assets/readme-fvGAmUAC.js","assets/MKS_Parts-BMTm1jcY.css","assets/MKS_Tags--sx4i2SE.js","assets/TagBauteilListe-CbzO9Ssg.js","assets/TagBauteilListe-tn0RQdqM.css","assets/MKS_Tags-Byav8agq.css","assets/MKS_Abbr-BE5QVt32.js","assets/QExpansionItem-CPBnmzC_.js","assets/QItemLabel-BShXdsyG.js","assets/QSeparator-B6nhb7zC.js","assets/QList-B3qelI_B.js","assets/AboutPage-DujK8Ot0.js","assets/SettingsPage-Cfw19JUx.js","assets/use-checkbox-Vvl_7iO8.js","assets/QSelect-u4yn9hhg.js","assets/position-engine-3G5qkQrF.js","assets/nodes-aPdHXhih.js","assets/format-bUe-jtY6.js","assets/History-dJyuw0sM.js","assets/is-DH6RP92W.js","assets/MDDemo-BonVus0E.js","assets/MDDev-D4fKmfuB.js","assets/parts-meta-BJccNloS.js","assets/QCheckbox-DsHUOxz1.js","assets/use-quasar-CV3mK6Hy.js","assets/parts-meta-B7HlzVRC.css","assets/MainLayout-ZpcuyFml.js","assets/touch-D_xTv0pD.js","assets/MainLayout-DRAvO3Ah.css","assets/MKS_Part_Details-B_mw_Fh_.js","assets/MKS_Part_Details-7iw0FdPi.css","assets/MKS_Part_SubMarkdownFile-BhcF-BI4.js","assets/MyMarkdown-BWiokZVb.js","assets/es-DZyqiENJ.js","assets/MKS_Part_SubMarkdownFile-CJ4xuokP.css","assets/MKS_Tag_Details-DNp2E-Jh.js","assets/ErrorNotFound-T-rQ1X13.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-BsSQZHsL.js";
//#region src/router/routes.js
var childrenCommon = [
	{
		title: "Parts",
		icon: "precision_manufacturing",
		path: "/",
		component: () => __vitePreload(() => import("./MKS_Parts-D2TqUzh2.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]))
	},
	{
		title: "Tags (WIP)",
		icon: "precision_manufacturing",
		path: "/tags",
		component: () => __vitePreload(() => import("./MKS_Tags--sx4i2SE.js"), __vite__mapDeps([31,1,2,3,4,13,14,7,8,15,16,6,17,9,18,19,20,12,21,22,23,24,26,27,28,29,32,33,34])),
		visible: false
	},
	{
		title: "Glossar",
		icon: "precision_manufacturing",
		path: "/abbr/:id?",
		component: () => __vitePreload(() => import("./MKS_Abbr-BE5QVt32.js"), __vite__mapDeps([35,3,2,4,13,14,7,8,15,36,6,37,10,12,38,18,19,39,24,22,25])),
		props: true
	},
	{
		title: "About",
		icon: "info",
		path: "about",
		component: () => __vitePreload(() => import("./AboutPage-DujK8Ot0.js"), __vite__mapDeps([40,2,3,4,24,7,8,22,28]))
	},
	{
		title: "Settings",
		icon: "settings",
		path: "settings",
		component: () => __vitePreload(() => import("./SettingsPage-Cfw19JUx.js"), __vite__mapDeps([41,2,3,4,42,6,7,8,14,23,12,43,37,10,44,19,45,21,17,9,18,20,22,46,47,11,48,24,26,27,28,29])),
		visible: true
	},
	{
		title: "MD-Demo",
		icon: "brush",
		path: "/md-demo",
		component: () => __vitePreload(() => import("./MDDemo-BonVus0E.js"), __vite__mapDeps([49,3,2,4,24,7,8,22])),
		visible: false
	},
	{
		title: "MD-Dev",
		icon: "brush",
		path: "/md-dev",
		component: () => __vitePreload(() => import("./MDDev-D4fKmfuB.js"), __vite__mapDeps([50,2,3,4,24,7,8,22,29])),
		visible: false
	},
	{
		title: "Parts Meta-Data Table",
		icon: "brush",
		path: "/tools-parts-meta",
		component: () => __vitePreload(() => import("./parts-meta-BJccNloS.js"), __vite__mapDeps([51,2,3,4,5,6,7,8,9,10,11,12,52,42,14,23,43,37,44,19,45,21,17,18,20,22,46,47,48,16,39,24,38,53,26,27,28,29,54])),
		visible: false
	}
];
var routes = [{
	path: "/",
	component: () => __vitePreload(() => import("./MainLayout-ZpcuyFml.js"), __vite__mapDeps([55,1,2,3,4,5,6,7,8,9,10,11,12,37,14,39,56,44,19,45,21,46,47,53,22,57])),
	children: [
		{
			path: "part/:part_name/",
			component: () => __vitePreload(() => import("./MKS_Part_Details-B_mw_Fh_.js"), __vite__mapDeps([58,1,2,3,4,5,6,7,8,9,10,11,12,24,22,25,26,27,28,29,59])),
			props: true
		},
		{
			path: "part/:part_name/:pathMatch(.*.md)+",
			component: () => __vitePreload(() => import("./MKS_Part_SubMarkdownFile-BhcF-BI4.js"), __vite__mapDeps([60,1,61,3,2,4,62,5,6,7,8,9,10,11,12,24,22,25,26,27,28,29,63])),
			props: true
		},
		{
			path: "part/",
			redirect: "/"
		},
		{
			path: "tag/:tag_name?",
			component: () => __vitePreload(() => import("./MKS_Tag_Details-DNp2E-Jh.js"), __vite__mapDeps([64,2,3,4,24,7,8,22,26,27,28,29,32,1,33])),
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
	component: () => __vitePreload(() => import("./ErrorNotFound-T-rQ1X13.js"), __vite__mapDeps([65,2,3,4,5,6,7,8,9,10,11,12]))
}];
//#endregion
export { routes as n, childrenCommon as t };
