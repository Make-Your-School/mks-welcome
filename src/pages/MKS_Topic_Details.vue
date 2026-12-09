<template>
    <q-page class="q-pa-md">
        <q-btn
            flat
            dense
            round
            icon="arrow_back"
            aria-label="zurück"
            class="fixed-top-left q-ma-sm"
            style="left: 2.5em"
            @click="backHandler()"
        />
        <div class="q-pt-lg">
            <template v-if="topic">
                <component :is="topic.content" :key="topic.name" />
                <hr />
                <a :href="sourceURL" target="_blank">edit source</a>
            </template>
            <p v-else>Zu „{{ topic_name }}“ gibt es noch keine Seite.</p>
        </div>
    </q-page>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useMeta } from 'quasar'
import mksTopics from 'src/content_md/mksTopics.js'

const props = defineProps({
    topic_name: String,
})

// computed: the page is reused when navigating from one topic to the next
const topic = computed(() => mksTopics[props.topic_name])
const sourceURL = computed(
    () => `${process.env.appinfo.projectUrl}blob/main/public/${topic.value.path_base}readme.md`,
)

// the router keeps the scroll position of the previous page
watch(
    () => props.topic_name,
    () => window.scrollTo(0, 0),
    { immediate: true },
)

useMeta(() => ({ title: topic.value?.meta.title ?? props.topic_name }))

const router = useRouter()
function backHandler() {
    if (window.history.state?.back) {
        router.back()
    } else {
        router.push('/topics')
    }
}
</script>
