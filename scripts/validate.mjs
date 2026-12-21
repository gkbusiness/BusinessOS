import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const fail = (message) => { console.error("FAIL:", message); process.exitCode = 1; };
const html = readFileSync("index.html", "utf8");
const css = readFileSync("styles.css", "utf8");
const js = readFileSync("app.js", "utf8");
const sql = readFileSync("supabase/schema.sql", "utf8");

for (const asset of ["styles.css", "app.js"]) {
  if (!existsSync(asset) || !html.includes(asset)) fail(`Missing or unlinked asset: ${asset}`);
}
if ((css.match(/{/g) || []).length !== (css.match(/}/g) || []).length) fail("CSS brace count is unbalanced");
if ((sql.match(/\$\$/g) || []).length % 2 !== 0) fail("SQL dollar-quoted function body is not closed");
const jsCheck = spawnSync(process.execPath, ["--check", "app.js"], { encoding: "utf8" });
if (jsCheck.status !== 0) fail(jsCheck.stderr || "JavaScript syntax check failed");
if (!js.includes('businessos-theme')) fail("Theme persistence hook is missing");
if (!html.includes('id="mobile-nav"') || !html.includes('id="menu-toggle"')) fail("Mobile navigation hooks are missing");
if (process.exitCode) process.exit(process.exitCode);
console.log("BusinessOS static checks passed. Note: these checks do not replace browser, database or security testing.");
