<template>
    <!-- <q-page class="flex flex-center content-stretch"> -->
    <!-- class="col" style="min-height: 0" -->
    <q-page class="part-detail-page">
        <q-btn
            flat
            dense
            round
            icon="arrow_back"
            aria-label="zurück"
            @click="backHandler()"
            class="fixed-top-left q-ma-sm back"
            style="left: 2.5em"
        >
            <!-- @click="$router.go(-1)" -->
        </q-btn>
        <!-- <component class="part-content" :is="part.content" /> -->
        <MyMarkdown :source="mdFileContent" :filePath="mdFile"></MyMarkdown>
        <hr />
        <a :href="mysLink">{{ props.part_name + '/' + props.pathMatch.join('/') }}</a> - (<a
            :href="urlWebSource"
            target="_blank"
            >edit source</a
        >)
    </q-page>
</template>

<script setup>
import { watchEffect, ref } from 'vue'
// import { shallowRef } from 'vue'
import { useRoute } from 'vue-router'
import { partPath, URL_STYLE_PART, URL_STYLE_TEIL } from 'src/content_md/partAlias'
// import { useQuasar } from "quasar";

// import PartDetails from 'src/components/PartDetails.vue'
import MyMarkdown from 'src/components/MDComponents/MyMarkdown.vue'

const props = defineProps({
    part_name: String,
    pathMatch: Array,
})

console.log('props.part_name', props.part_name)
console.log('props.pathMatch', props.pathMatch)

import { useMDContentStore } from 'src/stores/mdContent'
const mdContent = useMDContentStore()
console.log('mdContent', mdContent)
const part = mdContent.mks.parts[props.part_name]
console.log('part', part)

const mysLink = location.href
const route = useRoute()

import { useMeta } from 'quasar'
useMeta(() => {
    const fileName = props.pathMatch.at(-1).replace(/\.md$/, '')
    // soft hyphens are only for line breaks in the page - not wanted in the tab title
    const partTitle = part.meta.title.replaceAll('\u00AD', '')
    return { title: `${fileName} - ${partTitle}` }
})

const urlWebSource = part.submodule.urlWeb + '/blob/main/' + props.pathMatch.join('/')

// back to the part page in the same address style
const appPartURL = ref(
    partPath(props.part_name, route.path.startsWith('/teil/') ? URL_STYLE_TEIL : URL_STYLE_PART),
)
const mdFile = ref(`${process.env.publicPath}${part.path_base}${props.pathMatch.join('/')}`)
const mdFileContent = ref('')

import { useRouter } from 'vue-router'
const router = useRouter()
async function backHandler() {
    // vue-router stores the previous in-app entry in history.state.back
    // (the Navigation API is not available in older browsers)
    if (window.history.state?.back) {
        await router.back()
        // Handle any required clean-up after
        // navigation has finished
    } else {
        console.log('appPartURL', appPartURL.value)
        router.push(appPartURL.value)
    }
}

watchEffect(async () => {
    mdFile.value = `${process.env.publicPath}${part.path_base}${props.pathMatch.join('/')}`
    // console.log('mdFile.value', mdFile.value)
    // mks-welcome/mks/parts/mks-DFRobot-DFR0534/AdapterLoeten.md
    const response = await fetch(mdFile.value)
    // console.log(response)
    mdFileContent.value = await response.text()
    // console.log('mdFileContent.value', mdFileContent.value)
})
</script>

<style lang="sass" scoped>
.part-detail-page
    padding: 1em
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
            font-size: var(--display-large)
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
