# tool collection


## prepare initial content setup

### convert wordpress export.xml to json/markdown

use
https://github.com/s-light/wordpress-export-to-markdown/tree/MYS

with this commandline:
```bash
npx wordpress-export-to-markdown \
--wizard false \
--frontmatter-fields "title,date,categories,tags,coverImage,draft,meta.material_number:material_number,meta.material_type:material_type,meta.material_short_description:material_short_description"
```

the relevant changes: add these fields to the frontmatter-fields part:
- `meta.material_number:material_number`
- `meta.material_type:material_type`
- `meta.material_short_description:material_short_description`

this way you end up with an directory `output`.
containing a `posts.json` file and a subfolder `custom/cpt_material/` with than one folder per part - also containing all images.


### convert posts.json to reposData.json

start up mks-welcome app
```bash
/mks-welcome (main *)$ quasar dev
```
navigate to
https://localhost:9000/mks-welcome/tools/convert-posts-to-reposData


### now

maybe tweak the scripts to fix errors..
;-)

```bash
/mks-welcome/tools (main *)$ node setup_github_repos.mjs
/mks-welcome/tools (main *)$ node add_submodules.mjs
/mks-welcome/tools (main *)$ node prepare_frontmatter.mjs
/mks-welcome/tools (main *)$ node fill_content.mjs
```


## compare the parts with the old materialkoffer

```bash
yarn diff:old-site                # all parts
yarn diff:old-site --part UNO_R3  # only matching folders
yarn diff:old-site --report diff.md
```

`tools/diff-old-site.mjs` reads the old site through the WordPress REST API
(`https://makeyourschool.de/wp-json/wp/v2/cpt_material`, no login needed)
and compares the text of the `## Beschreibung` section of every part with it.
The parts are matched by title.
Lines with `-` are only on the old site, lines with `+` only in the repo.
Parts that exist only on one side are listed at the end.
Needs network access and the `diff` command.


## changes since the last release

```bash
yarn diff:release                 # since the latest git tag
yarn diff:release --since v2.1.0
yarn diff:release --report diff.md
```

`tools/diff-release.mjs` lists the changed, new and removed parts (text diff of the `readme.md`,
file names of changed examples) and the changed topics.
It needs the full git history, also of the submodules.

The `Build and Deploy` workflow runs this and `diff:old-site` and keeps each result in its own issue (`Changes since the last release`, `Differences to the old materialkoffer`).
An issue is closed when its report is empty.
