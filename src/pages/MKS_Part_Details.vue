<template>
    <!-- <q-page class="flex flex-center content-stretch"> -->
    <!-- class="col" style="min-height: 0" -->
    <q-page class="part-detail-page">
        <q-btn
            flat
            dense
            round
            icon="arrow_back"
            aria-label="zurück zur Übersicht"
            class="fixed-top-left q-ma-sm back"
            style="left: 2.5em"
            @click="backHandler()"
        >
            <!--
                @click="$router.back()"
                @click="$router.push('/')"
                 @click="$router.go(-1)"
            -->
        </q-btn>
        <header>
            <div class="info">
                <h2 class="material_number">{{ part.meta.material_number }}</h2>
                <h1 class="title">{{ part.meta.title }}</h1>
                <h4 class="part_description">{{ part_description }}</h4>
            </div>
            <img :src="coverImage" :alt="part.meta.title" />
        </header>
        <div v-if="libraries.length" class="part-libraries">
            <strong>Benötigte Bibliotheken:</strong>
            <ul>
                <li v-for="name in libraries" :key="name">
                    <code>{{ name }}</code>
                </li>
            </ul>
            <router-link to="/topics/Bibliotheken">So installierst du sie</router-link>
        </div>
        <component class="part-content" :is="part.content" />
        <hr />
        <a :href="mysLink">{{ props.part_name }}</a> - (<a
            :href="part.submodule.urlWeb"
            target="_blank"
            >edit source</a
        >)
    </q-page>
</template>

<script setup>
// import { watch } from 'vue'
// import { shallowRef } from 'vue'
// import { useRoute } from 'vue-router'

// import { useQuasar } from 'quasar'

// import PartDetails from 'src/components/PartDetails.vue'

const props = defineProps({
    part_name: String,
})

console.log('props.part_name', props.part_name)

import { useMDContentStore } from 'src/stores/mdContent'
const mdContent = useMDContentStore()
console.log('mdContent', mdContent)
const part = mdContent.mks.parts[props.part_name]
console.log('part', part)

const mysLink = location.href

// the router keeps the scroll position of the previous page
window.scrollTo(0, 0)

import { useMeta } from 'quasar'
// soft hyphens are only for line breaks in the page - not wanted in the tab title
useMeta(() => ({ title: part.meta.title.replaceAll('\u00AD', '') }))

const publicPath = process.env.publicPath
// console.log('publicPath', publicPath)
const coverImage = `${publicPath}${part.path_base}/${part.meta.coverImage}`
// console.log('part.path_base', part.path_base)
// console.log('coverImage', coverImage)

import { computed } from 'vue'
// Library Manager names from the front matter field `arduino_libraries`
const libraries = computed(() => part?.meta?.arduino_libraries ?? [])
const part_description = computed(() => {
    // console.log(part?.meta)
    // many readmes have no repo_manufacture: use manufacture instead
    const manufacture = part?.meta?.repo_manufacture ?? part?.meta?.manufacture
    return `${manufacture?.replace(/([A-Z])/g, ' $1')} - ${part?.meta?.repo_part?.replaceAll('_', ' ')}`
})

import { useRouter } from 'vue-router'
const router = useRouter()
async function backHandler() {
    // vue-router stores the previous in-app entry in history.state.back
    // (the Navigation API is not available in older browsers)
    if (window.history.state?.back) {
        console.log('canGoBack')
        await router.back()
        // Handle any required clean-up after
        // navigation has finished
    } else {
        router.push('/')
    }
}

import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'
// same as beforeRouteLeave option but with no access to `this`
onBeforeRouteLeave((to, from) => {
    console.log('onBeforeRouteLeave')
    console.log('to', to)
    console.log('from', from)
})

// same as beforeRouteUpdate option but with no access to `this`
onBeforeRouteUpdate(async (to, from) => {
    console.log('onBeforeRouteUpdate')
    console.log('to', to)
    console.log('from', from)
})

// const route = useRoute()
// console.log('route', route);

// watch(
//     () => route.params.part_name,
//     (newId, oldId) => {
//         // react to route changes...
//         console.log(`newID: '${newId}'; oldId: '${oldId}'`);
//     },
// )
</script>

<style lang="sass" scoped>
.part-detail-page
    padding: 1em
.part-libraries
    max-width: 50rem
    margin: 1em auto
    padding: 0.5em 1em
    border: 1px solid currentColor
    border-radius: 0.5em
    ul
        margin: 0.3em 0
.back
    display: block
    // margin-left: 3em
    cursor: pointer
header
    display: flex
    flex-direction: row
    flex-wrap: wrap
    justify-content: center
    align-content: stretch
    align-items: center
    margin-top: 1em
    .info
        order: 0
        flex: 0 1 auto
        align-self: auto
        display: flex
        flex-direction: column
        flex-wrap: wrap
        justify-content: center
        align-content: center
        align-items: center
        .material_number
            position: relative
            margin-bottom: 1em
        .title
            margin: 0
            text-align: center
            // scale down on narrow screens, so long german words fit
            font-size: clamp(20px, 6vw, var(--display-large))
            // fallback for words that are still too long
            max-width: 100%
            overflow-wrap: anywhere
        .material_short_descr
            // font-size: var(--display-extra-small)

    img
        max-width: 100vw
        max-height: 35rem
</style>

<style lang="sass">
.part-content > h1:first-of-type
    display: none

.part-content > p:first-of-type > img
    display: none
</style>
