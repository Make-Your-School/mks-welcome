import { importSingleFile } from './helperFn'

const items_dir = import.meta.glob(`../../public/mks/topics/*/readme.md`, { eager: true })

const mksTopics = Object.fromEntries(
    Object.entries(items_dir).map(([path, importedObj]) => {
        const name = path.split('/').at(-2)
        return [name, importSingleFile(importedObj, `mks/topics/${name}/`, path, name)]
    }),
)

export default mksTopics
