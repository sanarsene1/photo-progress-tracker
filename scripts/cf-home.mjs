// After `vite build`: serve the static home directly on "/" (200, no redirect) for Cloudflare deploys.
import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync("public/site/index.html", "utf8");
writeFileSync("dist/client/index.html", src.replace("<head>", '<head>\n<base href="/site/">'));
console.log("dist/client/index.html written");
