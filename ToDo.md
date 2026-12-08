# ToDo

## Make licenses of third-party content clearly visible for contributors

Contributors add images, screenshots, icons, texts and code. Today nothing tells
them what they are allowed to add, or how to credit it.

### Current state (checked 2026-12-08)

- `LICENSE` in this repo: CC BY-NC-SA 4.0.
- `LICENSE` in the part repos under `public/mks/parts/`: MIT (all 77 start with
  the MIT text).
- `README.md`, `docu/*.md` and `public/about.md` do not mention licenses.

### 1. Decide (needed before writing the notice)

- [ ] Which license applies to what? Text, images and code; this repo and the
      part repos. The CC BY-NC-SA / MIT difference should be intended and
      explained, or fixed.
- [ ] Which licenses do we accept for third-party content? Suggestion:
    - fine: own work, CC0 / public domain, CC BY
    - check first: CC BY-SA, GPL / AGPL, manufacturer images, screenshots of
      software
    - not allowed: anything without a stated license ("found on the web")
- [ ] How do we credit? Suggestion: one line below the image with author,
      source link and license.
- [ ] Rule for logos and trademarks (Arduino, Seeed Studio, Raspberry Pi, ...).

### 2. Write a very prominent notice

- [ ] `README.md`: short section near the top, linking to the details.
- [ ] `docu/contributions.md`: full rules with examples.
- [ ] `docu/neues_bauteil_hinzufuegen.md` and `docu/neues_thema_hinzufuegen.md`: link
      to the rules.
- [ ] `mks-BauteilTemplate` repo: same notice, so new parts get it.
- [ ] Existing part repos: add a link to the rules.
- [ ] Website: show the license on the About page and near the `edit source`
      links (parts, part subpages, topics).
- [ ] Pull request template with a checkbox "I am allowed to publish this
      content under the license of this repository".

Draft text (German, to be adjusted after the decisions above):

> [!IMPORTANT]
> **Bitte nur Inhalte hinzufügen, die du veröffentlichen darfst!**
> Bilder, Texte und Code aus dem Internet sind nicht automatisch frei.
> Verwende eigene Werke oder Inhalte mit passender Lizenz (z.B. CC0) und gib
> immer Quelle, Urheber\*in und Lizenz an.
> Wenn du unsicher bist: frage nach, bevor du etwas hochlädst.

### 3. Check existing content

- [ ] Images and texts in all part repos: origin and license known? Includes
      product photos and cover images.
- [ ] `public/mks/parts/mks-Raspberry_Pi-4B/readme.md`: pinout diagram credited
      to Raspberry Pi Ltd, no license named.
- [ ] Texts taken from manufacturer pages, wikis or Wikipedia.
- [ ] Example code and bundled libraries in the part repos: keep their original
      license headers.
- [ ] `public/mks/topics/`: Arduino IDE screenshots (`SerialMonitor/`,
      `ArduinoIDE/`). The IDE is AGPL-3.0.
- [ ] `public/mks/topics/Breadboard/breadboard.svg`: from openclipart (CC0),
      credited on the page. Nothing to do unless the credit rule changes.
- [ ] `public/mks/tags/`: SVG images. `led-lamp-green-on.svg` has no obvious
      license statement.
- [ ] Fonts in `src/css/fonts/`: license files included?
