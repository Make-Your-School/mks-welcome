<template>
    <q-page class="flex column" style="align-items: center">
        <section>
            <h1>{{ appinfo.productName }}</h1>
        </section>
        <section>
            <h2>Deine App-Einstellungen:</h2>
            <div>
                <h3>Bauteil Übersicht</h3>
                <q-select
                    rounded
                    outlined
                    v-model="settings.sorting"
                    :options="['recommend', 'material_number']"
                    label="Sorting"
                />
                <q-toggle
                    v-model="settings.hide_EOL"
                    icon="alarm"
                    label="Verberge Bauteile die Nicht mehr verfügbar sind (EOL: End Of Live)"
                />
                <br />
                <q-toggle
                    v-model="settings.search_in_content"
                    icon="alarm"
                    label="suche auch in Text-Inhalt der Bauteile (anstatt nur in den Meta-Informationen)"
                />
                <br />
            </div>
            <div>
                <h3>Adressen der Bauteile</h3>
                <q-btn-toggle
                    v-model="settings.part_url_style"
                    rounded
                    no-caps
                    toggle-color="primary"
                    :options="[
                        { label: 'Einfach: /teil/tastenfeld', value: 'teil' },
                        { label: 'Technisch: /part/mks-Adafruit-…', value: 'part' },
                    ]"
                />
                <p>
                    Gilt für die Links in der Bauteil-Übersicht. Beide Adressen zeigen dieselbe
                    Seite.
                </p>
            </div>
            <!-- <div>
                ToDo
                <ul>
                    <li>font-size</li>
                    <li>colors</li>
                    <li>?</li>
                    <li>...</li>
                </ul>
            </div> -->
        </section>
    </q-page>
</template>

<script setup>
// import { ref, computed } from "vue";
// import { useQuasar } from "quasar";
import { watch } from 'vue'
import { LocalStorage, useMeta } from 'quasar'
import { useMDContentStore, URL_STYLE_STORAGE_KEY } from 'src/stores/mdContent'
useMeta({ title: 'Settings' })

const mdContent = useMDContentStore()
console.log('mdContent', mdContent)
const settings = mdContent.settings

watch(
    () => settings.part_url_style,
    (style) => LocalStorage.set(URL_STYLE_STORAGE_KEY, style),
)

const appinfo = process.env.appinfo
</script>
