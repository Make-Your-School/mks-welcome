<template>
    <!-- style="min-height: 0" -->
    <!-- @keydown="handleKeydown" -->
    <q-layout view="lHh Lpr lFf">
        <!-- <q-header elevated>
            <q-toolbar>
                <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

                <q-toolbar-title> Quasar App </q-toolbar-title>

                <div>Quasar v{{ $q.version }}</div>
            </q-toolbar>
        </q-header> -->
        <q-btn
            flat
            dense
            round
            icon="menu"
            aria-label="Menu"
            @click="toggleLeftDrawer"
            class="fixed-top-left q-ma-sm"
            style="z-index: 10000"
        >
        </q-btn>
        <q-btn
            class="fixed-top-right q-ma-sm"
            flat
            round
            @click="$q.dark.toggle()"
            :icon="$q.dark.isActive ? 'brightness_2' : 'brightness_5'"
            style="z-index: 10000"
        />

        <q-drawer v-model="leftDrawerOpen" bordered elevated overlay>
            <q-list class="q-pt-xl q-pb-xl">
                <EssentialNavigation :show-invisible="showInvisible" />

                <q-item>
                    <q-item-section>
                        <q-btn
                            flat
                            round
                            @click="$q.dark.toggle()"
                            :icon="$q.dark.isActive ? 'brightness_2' : 'brightness_5'"
                        />
                    </q-item-section>
                </q-item>
                <q-item>
                    <q-item-section> </q-item-section>
                </q-item>

                <q-item-label
                    header
                    class="fixed-bottom appinfo"
                    v-touch-hold:1000.mouse="handleMagicClick"
                    style="margin-bottom: 30px"
                >
                    {{ appinfo.productName }} v{{ appinfo.version }}
                    <br />
                    Quasar v{{ $q.version }}
                    <br />
                    last update {{ lastHmrUpdate }}
                    <q-tooltip>
                        {{ buildinfo_formatted }}
                    </q-tooltip>
                </q-item-label>
            </q-list>
        </q-drawer>

        <!-- style="min-height: 0" -->
        <q-page-container class="fit">
            <!-- key: the part pages read their content only once,
                 so linking from one part to another needs a new instance -->
            <router-view v-slot="{ Component, route }">
                <component :is="Component" :key="route.params.part_name ?? route.params.alias" />
            </router-view>
        </q-page-container>
    </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

import EssentialNavigation from 'components/EssentialNavigation.vue'

defineOptions({
    name: 'MainLayout',
})

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
    leftDrawerOpen.value = !leftDrawerOpen.value
}

const showInvisible = ref(false)
// function handleKeydown(event) {
//     console.log("keydown event", event);
//     leftDrawerOpen.value = true;
// }
function handleMagicClick() {
    showInvisible.value = !showInvisible.value
}

const appinfo = process.env.appinfo
const buildinfo = process.env.buildinfo
const buildinfo_formatted = JSON.stringify(buildinfo, null, 4)

// e.g. in a small composable/store
const lastHmrUpdate = ref(buildinfo.buildDate) // fallback: prod build value

if (import.meta.hot) {
    import.meta.hot.on('vite:beforeUpdate', () => {
        lastHmrUpdate.value = new Date().toISOString()
    })
}

const $q = useQuasar()

// const dark = ref(true);
// watchEffect(() => {
//     $q.dark.set(dark);
// });
// https://quasar.dev/quasar-plugins/addressbar-color
// $q.addressbarColor.set('#a2e3fa')
// dark mode
// get status
// console.log($q.dark.isActive); // true, false
// get configured status
// console.log($q.dark.mode) // "auto", true, false
// set status
// $q.dark.set(true); // or false or "auto"
// toggle
// $q.dark.toggle()
</script>

<style lang="sass" scoped>
.appinfo
    margin-bottom: 2em
</style>
