# The MakeYourSchool library

The Arduino library `MakeYourSchool` (repository
[`mks-library`](https://github.com/Make-Your-School/mks-library)) has two jobs:

- it installs every library the examples need (`depends=` in `library.properties`),
- it brings all examples of the parts and topics, grouped by part, to
  _File > Examples > MakeYourSchool_ in the Arduino IDE.

The repository is **generated**. Do not edit `examples/`, `library.properties` or
`README.md` there: change the part repositories and build again.

## Layout

```text
mks-library/
├── library.properties
├── README.md
├── src/MakeYourSchool.h
└── examples/
    ├── taster-knopf/
    │   ├── readme.md
    │   ├── Taster-minimal/Taster-minimal.ino
    │   └── Taster-if_else/Taster-if_else.ino
    └── summer/
        ├── readme.md
        └── Summer-Melodie/Summer-Melodie.ino ...
```

- The folder of a part is its short address (`/teil/taster-knopf/`, see
  [part-urls.md](./part-urls.md)): the slug of the `title` in the part `readme.md`.
- The sketch name is `Teil-Beschreibung` (see [`docu/beispiele.md`](../beispiele.md)).
  It only has to be unique inside the part folder, so two parts can have the same example name.
- `readme.md` in a part folder names the exact part (repository name, link, product page)
  as plain text. Someone who downloads a single example finds the part there.

## Building

```bash
node tools/build-library.mjs                  # writes to ../mks-library
node tools/build-library.mjs --out /path/to/mks-library
node tools/build-library.mjs --version 0.3.0  # set the version in library.properties
node tools/build-library.mjs --dry-run        # only report
```

It uses the same example list as the website and `yarn check:compile`
(`tools/examples-list.mjs`): the examples a visitor sees, without `dev` and `old`
folders and without placeholders.

It writes `examples/` (the folder is emptied first), `library.properties` and `README.md`.
`author`, `maintainer` and `version` stay as they are in the existing `library.properties`,
unless `--version` is given. Everything else in the repository (`src/`, `LICENSE`, the
workflow) is not touched.

## Libraries (`depends=`)

`depends=` is the union of `arduino_libraries` in the front matter of the part `readme.md`:

```yaml
arduino_libraries:
    - 'Grove - LCD RGB Backlight'
```

- Use the name from the Arduino Library Manager - `depends=` only works with libraries that
  are in the Library Manager index.
- If the examples of a part include a header that is not a core header and the part has no
  list, the build stops. The core headers (`SoftwareSerial.h`, `Wire.h`, `WiFiS3.h`, ...) are
  listed in `CORE_HEADERS` in `tools/build-library.mjs`.
- The build does not check that a listed library is really the one the include needs.
  `yarn check:compile` on a machine with the libraries installed does.

## Release

1. Build with `--version`.
2. Commit in `mks-library`, tag `vX.Y.Z`.
3. The Library Manager picks up new tags of a registered library on its own. The first
   registration is a pull request to
   [arduino/library-registry](https://github.com/arduino/library-registry).

The workflow `arduino-lint.yml` in `mks-library` checks the library on every push.
