import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public", { recursive: true });
copyFileSync("standalone/index.html", "public/full-site.html");
console.log("Synced standalone/index.html -> public/full-site.html");
