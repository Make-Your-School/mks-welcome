import { defineBoot } from '#q-app/wrappers'
import { defineAsyncComponent } from 'vue'

const MDCode = defineAsyncComponent(() => import('src/components/MDComponents/MDCode.vue'))
const MDAbbr = defineAsyncComponent(() => import('src/components/MDComponents/MDAbbr.vue'))
const MDExamples = defineAsyncComponent(() => import('src/components/MDComponents/MDExamples.vue'))
const YTEmbed = defineAsyncComponent(() => import('src/components/YTEmbed.vue'))

// Register custom Markdown components globally, but load their code only when
// rendered so pages that don't use them don't pay for their dependencies.
export default defineBoot(async ({ app }) => {
    app.component('MDCode', MDCode)
    app.component('MDAbbr', MDAbbr)
    app.component('MDExamples', MDExamples)
    app.component('YTEmbed', YTEmbed)
})
