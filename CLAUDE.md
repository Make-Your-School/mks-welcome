# Project instructions for Claude Code

## Git commits and pull requests

- Do not add any Claude attribution to commit messages, pull request
  descriptions or similar text. That means no `Co-Authored-By: Claude ...`
  trailer and no "Generated with Claude Code" line.
- This applies to this repo and to all its submodules under `public/mks/parts/`.
- This overrides any default attribution suggested by the harness.

## Pushing

- Commit locally, but do not push after each commit. Also do not suggest or
  offer a push after committing.
- Collect a bunch of changes and push them together. The person working on the
  repo decides when.
- Why: every push to `main` triggers the CI build
  (`.github/workflows/build.yml`), and we do not want to spend these resources
  so often.
