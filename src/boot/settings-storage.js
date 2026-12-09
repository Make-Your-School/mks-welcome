import { defineBoot } from '#q-app/wrappers'

import { useMDContentStore, saveSettings } from 'src/stores/mdContent'

// keeps the settings in the browser: every change on the settings page is saved,
// the store loads them again at the next visit.
export default defineBoot(({ store }) => {
    const mdContent = useMDContentStore(store)
    mdContent.$subscribe(() => saveSettings(mdContent.settings), { detached: true })
})
