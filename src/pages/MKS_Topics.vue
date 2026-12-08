<template>
    <q-page class="q-pa-md">
        <h1>Grundlagen</h1>
        <q-list bordered separator class="rounded-borders">
            <q-item v-for="topic in topics" :key="topic.name" :to="`/topics/${topic.name}`">
                <q-item-section>{{ topic.meta.title ?? topic.name }}</q-item-section>
            </q-item>
        </q-list>
    </q-page>
</template>

<script setup>
import { useMeta } from 'quasar'
import mksTopics from 'src/content_md/mksTopics.js'

useMeta({ title: 'Grundlagen' })

const title = (topic) => topic.meta.title ?? topic.name
const topics = Object.values(mksTopics).sort((a, b) => title(a).localeCompare(title(b), 'de'))
</script>
