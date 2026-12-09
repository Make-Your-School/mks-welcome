import { partNameFromAlias } from '../content_md/partAlias.js'

// `/teil/:alias/` shows the same pages as `/part/:part_name/`:
// the alias is translated to the part name before the page gets it.
// an alias that does not exist shows the not-found page (and keeps the address).
const teilExists = (to) => {
    if (partNameFromAlias(to.params.alias) === undefined) {
        return {
            name: 'NotFound',
            params: { catchAll: to.path.substring(1).split('/') },
            query: to.query,
            hash: to.hash,
        }
    }
}

export const childrenCommon = [
    {
        // title: 'Welcome',
        // icon: 'home',
        title: 'Parts',
        icon: 'precision_manufacturing',
        path: '/',
        component: () => import('pages/MKS_Parts.vue'),
    },
    {
        title: 'Tags (WIP)',
        icon: 'precision_manufacturing',
        path: '/tags',
        component: () => import('pages/MKS_Tags.vue'),
        visible: false,
    },
    {
        title: 'Glossar',
        icon: 'precision_manufacturing',
        path: '/abbr/:id?',
        component: () => import('pages/MKS_Abbr.vue'),
        props: true,
    },
    {
        title: 'Grundlagen',
        icon: 'school',
        path: '/topics',
        component: () => import('pages/MKS_Topics.vue'),
    },
    // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    // app orga
    {
        title: 'About',
        // icon: 'mdi-information-variant',
        icon: 'info',
        path: 'about',
        component: () => import('pages/AboutPage.vue'),
    },
    {
        title: 'Settings',
        icon: 'settings',
        path: 'settings',
        component: () => import('pages/SettingsPage.vue'),
        visible: true,
    },

    // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    // dev
    {
        title: 'MD-Demo',
        icon: 'brush',
        path: '/md-demo',
        component: () => import('pages/dev/MDDemo.vue'),
        visible: false,
    },
    {
        title: 'MD-Dev',
        icon: 'brush',
        path: '/md-dev',
        component: () => import('pages/dev/MDDev.vue'),
        visible: false,
    },

    // {
    //     title: 'Convert `posts.json` to `reposData.json`',
    //     icon: 'brush',
    //     path: 'tools-convert-posts-to-reposData',
    //     component: () => import('pages/tools/convert-posts-to-repos.vue'),
    // },
    // {
    //     title: 'edit `reposData.json`',
    //     icon: 'brush',
    //     path: 'tools-edit-data',
    //     component: () => import('pages/tools/edit_data.vue'),
    // },
    {
        title: 'Parts Meta-Data Table',
        icon: 'brush',
        path: '/tools-parts-meta',
        component: () => import('pages/tools/parts-meta.vue'),
        visible: false,
    },
    // {
    //     title: "MDGlob",
    //     icon: "precision_manufacturing",
    //     path: "md-glob",
    //     component: () => import("pages/dev/MDGlob.vue"),
    // },
    // {
    //     title: "MD-Dev-Imported",
    //     icon: "brush",
    //     path: "md-dev-imported",
    //     component: () => import("pages/dev/MDDevImported.vue"),
    // },
    // {
    //     title: "MD-ManualRendering",
    //     icon: "brush",
    //     path: "md-manual-rendering",
    //     component: () => import("pages/dev/MDManualRendering.vue"),
    // },
    // {
    //     title: "MD-DevTooltip",
    //     icon: "brush",
    //     path: "md-dev-tooltip",
    //     component: () => import("pages/dev/MDDevTooltip.vue"),
    // },
    // {
    //     title: "Formatting Experiments",
    //     icon: "brush",
    //     path: "formatting-experiments",
    //     component: () => import("pages/dev/FormattingExperiments.vue"),
    // },
]

const routes = [
    {
        path: '/',
        component: () => import('layouts/MainLayout.vue'),
        children: [
            // {
            //     path: 'part',
            //     component: () => import('pages/MKS_Part_Details.vue')
            // },
            // { path: '', component: () => import('pages/Index.vue') },
            // { path: 'about', component: () => import('pages/About.vue') }
            // routes wihtout menu entries
            {
                path: 'part/:part_name/',
                component: () => import('pages/MKS_Part_Details.vue'),
                props: true,
            },
            {
                path: 'part/:part_name/:pathMatch(.*.md)+',
                // path: 'part/:part_name/:pathMatch(.*)+',
                component: () => import('pages/MKS_Part_SubMarkdownFile.vue'),
                props: true,
            },
            {
                path: 'part/',
                redirect: '/',
            },
            // short, readable addresses - see docu/technical/part-urls.md
            {
                path: 'teil/:alias/',
                component: () => import('pages/MKS_Part_Details.vue'),
                beforeEnter: teilExists,
                props: (route) => ({ part_name: partNameFromAlias(route.params.alias) }),
            },
            {
                path: 'teil/:alias/:pathMatch(.*.md)+',
                component: () => import('pages/MKS_Part_SubMarkdownFile.vue'),
                beforeEnter: teilExists,
                props: (route) => ({
                    part_name: partNameFromAlias(route.params.alias),
                    pathMatch: route.params.pathMatch,
                }),
            },
            {
                path: 'teil/',
                redirect: '/',
            },
            {
                path: 'topics/:topic_name',
                component: () => import('pages/MKS_Topic_Details.vue'),
                props: true,
            },
            {
                path: 'tag/:tag_name?',
                component: () => import('pages/MKS_Tag_Details.vue'),
                props: true,
            },
            {
                path: 'mks-welcome/:subPath*',
                // redirect: '/',
                // https://router.vuejs.org/guide/essentials/redirect-and-alias.html#Redirect
                redirect: (to) => {
                    console.log('to', to)
                    // the function receives the target route as the argument
                    // we return a redirect path/location here.
                    // return {
                    //     path: to.path.replace('mks-welcome/', ''),
                    //     query: to.query,
                    //     params: to.params,
                    // }
                    to.path = to.path.replace('mks-welcome/', '')
                    return to
                },
            },
            // add children that with menu-entries
            ...childrenCommon,
            // ...childrenDebug,
            // ...childrenWizard,
            // ...childrenDev
        ],
    },

    // Always leave this as last one,
    // but you can also remove it
    {
        path: '/:catchAll(.*)*',
        name: 'NotFound',
        component: () => import('pages/ErrorNotFound.vue'),
    },
]

export default routes
