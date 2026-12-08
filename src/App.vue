<template>
  <router-view />
</template>

<script setup>
import { useMeta } from 'quasar'

defineOptions({
    name: 'App'
});

// default HTML title - pages set their own `title` with `useMeta`
const { productName } = process.env.appinfo
useMeta({
    title: productName,
    titleTemplate: (title) => (title === productName ? title : `${title} - ${productName}`),
})
</script>
