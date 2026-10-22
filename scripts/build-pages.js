"use strict";
const { cpSync, mkdirSync, copyFileSync } = require("node:fs");
const { resolve } = require("node:path");

// Mirror the GitHub project URL locally; only public site assets are staged.
const destination = resolve(__dirname, "../dist/click-me-gbk");
mkdirSync(destination, { recursive: true });
for (const file of ["index.html", ".nojekyll"]) {
  copyFileSync(resolve(__dirname, "..", file), resolve(destination, file));
}
for (const directory of ["css", "js", "images", "fonts"]) {
  cpSync(resolve(__dirname, "..", directory), resolve(destination, directory), {
    recursive: true,
  });
}
