# Part URLs

Every part has two addresses that show the same page:

| address                                          | name                        | for                                           |
| ------------------------------------------------ | --------------------------- | --------------------------------------------- |
| `/part/mks-Adafruit-Membrane_3x4_matrix_keypad/` | repository name of the part | links in content, technical                   |
| `/teil/tastenfeld/`                              | alias made from the `title` | readable, close to the printed Materialkoffer |

`/part/…` stays the real address.
It is unique by design and the links in the part readmes use it (see `docu/neues_bauteil_hinzufuegen.md`).
`/teil/…` is an alias for it - the same pages, also for the sub pages (`/teil/tastenfeld/foo.md`).

## How the alias is made

The alias is the `title` from the front matter of the part `readme.md`:

- lower case
- `ä ö ü ß` become `ae oe ue ss`, other accents are dropped
- every run of other characters becomes one `-`
- soft hyphens are ignored

`Taster/Knopf (Platine)` becomes `taster-knopf-platine`, `Schrittmotor` becomes `schrittmotor`.

The lookup ignores the case: `/teil/Tastenfeld/` shows the same page as `/teil/tastenfeld/`.
(`/part/…` is case sensitive, because it is the repository name.)
The app always links to the lower case address.

There is no extra meta field.
Changing a `title` changes the `/teil/` address of that part.

### Titles have to be unique

If two parts have the same alias, **none of them gets a `/teil/` address** and the browser console shows a warning
(`parts alias '…' is used by …`).
Links to the part in the overview then fall back to `/part/…`, `/teil/…` shows the not-found page.
A part title that only differs in other characters (`A/B` and `A B`) is the same alias as well.

## Where it is implemented

- `src/content_md/partAlias.js`: `slugify`, the alias lookup and `partPath(partName, style)`
- `src/router/routes.js`: the `teil/:alias/` routes translate the alias to the part name and use the same pages as `part/:part_name/`.
  An unknown alias shows the not-found page and keeps the address.
- `src/layouts/MainLayout.vue`: `route.params.alias` is part of the `:key`, like `part_name`.
- `markdown-it-plugin-internal-links.js`: `/teil/…` links in the content are internal links as well.

This is an SPA (no pre-rendered pages): the alias is resolved in the browser, on the `404.html` fallback of the host.

## Setting for the links in the app

The settings page has _Adressen der Bauteile_:

- `teil` (_Einfach_, default): the part overview and the tag lists link to `/teil/…`
- `part` (_Technisch_): they link to `/part/…`

It is `settings.part_url_style` in `src/stores/mdContent.js`.
Like all settings it is kept in the `LocalStorage` of the browser (key `mks-settings`, one object):
the store loads it at start and `src/boot/settings-storage.js` saves every change.
Values that are not valid are ignored and the default is used.
Parts without an alias always link to `/part/…`.

The link checker (`yarn check:links`) only checks `/part/` and `/topics/` links, not `/teil/`.
