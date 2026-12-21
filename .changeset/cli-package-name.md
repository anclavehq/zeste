---
'@zeste/cli': patch
---

The help and the hint printed after `init` now give `npx @zeste/cli`, the package name on npm. `npx zeste` failed with a 404 in a project without the CLI installed.
