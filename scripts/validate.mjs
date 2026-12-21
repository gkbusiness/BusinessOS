import { readFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const fail = (message) => { console.error("FAIL:", message); process.exitCode = 1; };
const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");
const walk = (dir) => readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
  const rel = join(dir, entry.name);
  if (entry.isDirectory()) return walk(rel);
  return [rel.replaceAll("\\", "/")];
});
const htmlFiles = walk(".").filter((p) => extname(p).toLowerCase() === ".html" && !p.startsWith(".git/"));
const cssFiles = walk(".").filter((p) => extname(p).toLowerCase() === ".css");
const jsFiles = walk(".").filter((p) => extname(p).toLowerCase() === ".js");

for (const path of ["index.html", "styles.css", "app.js", "public-pages.css", "public-pages.js", "supabase/schema.sql", "auth.html", "auth.js", "supabase-config.js", "supabase/migrations/202612210001_auth_tenant_integrity.sql", "AUTHENTICATION-SETUP-HI.md", "admin.html", "admin.css", "admin.js", "supabase/migrations/202612210002_admin_control_center.sql", "supabase/functions/admin-invite/index.ts", "supabase/functions/admin-update-member/index.ts", "ADMIN-CONTROL-SETUP-HI.md"]) {
  if (!existsSync(join(root, path))) fail(`Required file is missing: ${path}`);
}
const sqlFiles = ["supabase/schema.sql", "supabase/migrations/202612210001_auth_tenant_integrity.sql"];
for (const file of sqlFiles) {
  const sql = read(file);
  if ((sql.match(/\$\$/g) || []).length % 2 !== 0) fail(`SQL dollar-quoted function body is not closed: ${file}`);
  if (/\bas\s+\$(?:\s|begin)|\n\$(?:;|\s)/i.test(sql)) fail("Invalid single-dollar function delimiter: " + file);
}

for (const file of cssFiles) {
  const css = read(file);
  if ((css.match(/{/g) || []).length !== (css.match(/}/g) || []).length) fail(`CSS brace count is unbalanced: ${file}`);
}
for (const file of jsFiles) {
  const check = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (check.status !== 0) fail(check.stderr || `JavaScript syntax check failed: ${file}`);
}

for (const file of htmlFiles) {
  const html = read(file);
  if (!/<html\b[^>]*\blang=["'][a-z]{2}/i.test(html)) fail(`Missing document language: ${file}`);
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length) fail(`Duplicate IDs in ${file}: ${[...new Set(duplicates)].join(", ")}`);
  const idSet = new Set(ids);
  for (const match of html.matchAll(/\bhref=["']#([^"']+)["']/g)) {
    if (!idSet.has(match[1])) fail(`Broken in-page anchor #${match[1]} in ${file}`);
  }
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    const target = match[1].trim();
    if (!target || target.startsWith("#") || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(target)) continue;
    const clean = target.split(/[?#]/, 1)[0];
    if (!clean) continue;
    let targetPath = resolve(root, dirname(join(root, file)), clean);
    if (target.endsWith("/")) targetPath = join(targetPath, "index.html");
    if (!existsSync(targetPath)) fail(`Broken local link/asset in ${file}: ${target}`);
  }
  for (const match of html.matchAll(/<a\b([^>]*\btarget=["']_blank["'][^>]*)>/gi)) {
    if (!/\brel=["'][^"']*noopener[^"']*["']/i.test(match[1])) fail(`External new-tab link missing rel=noopener in ${file}`);
  }
}

const home = read("index.html");
if (!home.includes('rel="canonical"') || !home.includes('property="og:title"') || !home.includes('application/ld+json')) fail("Public home SEO metadata is incomplete");
if (!home.includes('href="styles.css"') || !home.includes('src="app.js"')) fail("Public home assets are not linked");
if (!home.includes('id="language-toggle"') || !read("app.js").includes("const hi=")) fail("Main-site bilingual language toggle is missing");
if (!read("app.js").includes("prefers-reduced-motion")) fail("Reduced-motion support is missing");
if (!read("app.js").includes("businessos-theme")) fail("Theme persistence hook is missing");
for (const file of htmlFiles.filter((p) => p !== "index.html" && p !== "auth.html")) {
  const html = read(file);
  if (!html.includes("public-pages.js") && !(file.startsWith("pages/") && (html.includes("catalog.js") || file === "pages/index.html"))) fail(`Bilingual helper is not loaded: ${file}`);
}
const authPage = read("auth.html");
if (!authPage.includes('type="module" src="auth.js"')) fail("Authentication page is not wired to auth.js");
const adminPage = read("admin.html");
if (!adminPage.includes('type="module" src="admin.js"') || !adminPage.includes('href="admin.css"')) fail("Admin Control Center assets are not wired");
if (!read("workspace.html").includes('href="admin.html"') || !read("workspace.js").includes('workspace-admin-link')) fail("Workspace admin entry point is missing");
for (const file of ["supabase/functions/admin-invite/index.ts", "supabase/functions/admin-update-member/index.ts"]) {
  const source = read(file);
  if (!source.includes("SUPABASE_SERVICE_ROLE_KEY") || !source.includes("auth.getUser") || !source.includes("memberships")) fail("Admin Edge Function is missing required server-side authorization: " + file);
  if (source.includes("sb_secret_")) fail("A secret key literal must never be committed: " + file);
}
if (!read("auth.js").includes("signInWithPassword") || !read("auth.js").includes("signUp") || !read("auth.js").includes("resetPasswordForEmail") || !read("auth.js").includes("onAuthStateChange")) fail("Authentication flows are incomplete");
const publicConfig = read("supabase-config.js");
if (!publicConfig.includes("export const SUPABASE_URL =") || !publicConfig.includes("export const SUPABASE_ANON_KEY =")) fail("Supabase public config exports are missing");
const configuredKey = (publicConfig.split("export const SUPABASE_ANON_KEY = ")[1]?.split(";")[0] || "").trim().slice(1, -1);
if (configuredKey.startsWith("sb_secret_")) fail("A Supabase secret key must never appear in browser config");
if (configuredKey.split(".").length === 3) {
  try {
    const payload = JSON.parse(Buffer.from(configuredKey.split(".")[1], "base64url").toString("utf8"));
    if (payload.role !== "anon") fail("Only a Supabase anon public JWT is allowed in browser config");
  } catch { fail("Supabase JWT public key could not be parsed"); }
}

const sitemap = read("sitemap.xml");
for (const match of sitemap.matchAll(/<loc>(https:\/\/gkbusiness\.github\.io\/BusinessOS\/[^<]*)<\/loc>/g)) {
  const urlPath = new URL(match[1]).pathname.replace(/^\/BusinessOS\//, "");
  const localPath = urlPath ? urlPath.endsWith("/") ? urlPath + "index.html" : urlPath : "index.html";
  if (!existsSync(join(root, localPath))) fail(`Sitemap entry has no matching page: ${match[1]}`);
}
if (!read("robots.txt").includes("Sitemap: https://gkbusiness.github.io/BusinessOS/sitemap.xml")) fail("robots.txt sitemap reference is missing");

if (process.exitCode) process.exit(process.exitCode);
console.log(`BusinessOS public-site static checks passed: ${htmlFiles.length} HTML pages, ${cssFiles.length} CSS files, ${jsFiles.length} JS files. Browser, legal and backend tests remain separate release gates.`);
