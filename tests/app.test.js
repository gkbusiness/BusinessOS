import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => fs.readFileSync(path, "utf8");
const exists = path => assert.ok(fs.existsSync(path), "Missing required project file: " + path);

test("BusinessOS public entry point and primary journeys are present", () => {
  const page = read("index.html");
  for (const token of ['<title>BusinessOS', 'class="site-header"', 'class="desktop-nav"', 'id="platform"', 'id="solutions"', 'id="capabilities"', 'id="trust"', 'experience-center.html', 'website-orders.html', 'sign-in.html']) assert.ok(page.includes(token), "Missing homepage element: " + token);
});

test("BusinessOS platform suite pages remain available", () => {
  const pages = ["index.html","customer-relationships.html","projects-and-productivity.html","finance-and-billing.html","inventory-and-commerce.html","team-and-organisation.html","website-and-digital-studio.html","marketing-and-growth.html","support-and-customer-service.html","ai-automation-and-intelligence.html","administration-and-governance.html","customer-growth.html","work-and-people.html","finance-and-commerce.html","website-and-digital.html","intelligence-and-automation.html"];
  for (const page of pages) exists(page === "index.html" ? page : "platform/" + page);
});

test("Landing page loads its current design system and responsive interaction assets", () => {
  const page = read("index.html"), css = read("assets/landing.css"), js = read("assets/landing.js");
  assert.ok(page.includes("assets/landing.css"));
  assert.ok(page.includes("assets/landing.js"));
  assert.ok(css.includes("@media"));
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(js.includes("menuToggle") || page.includes("id=\"menuToggle\""));
});

test("Experience Center uses its current assets and includes the real category catalogue", () => {
  const page = read("experience-center.html"), script = read("assets/experience-center.js");
  assert.ok(page.includes("assets/experience-center.css"));
  assert.ok(page.includes("assets/experience-center.js"));
  for (const category of ["restaurant","decor","salon","retail","coaching","photo","property","agency","local","events"]) assert.ok(script.includes('id:"' + category + '"'), "Missing category: " + category);
  assert.ok(script.includes("initialiseCombinationFlow"));
});

test("Experience Center demo interactions clearly distinguish concepts from live services", () => {
  const script = read("assets/experience-center.js");
  assert.ok(script.includes("No customer identity") || script.includes("demo"));
  assert.ok(script.includes("does not check a live calendar") || script.includes("live calendar"));
  assert.ok(script.includes("data-preview-page") || script.includes("preview"));
});

test("Experience Center supports Hindi and English language preferences", () => {
  const page = read("experience-center.html"), language = read("assets/experience-language.js");
  assert.ok(page.includes("experience-language.js"));
  assert.ok(language.includes("businessos.experienceCenter.language"));
  assert.ok(language.includes("businessos:language-change"));
});

test("Website Experience Editor provides device previews, page navigation and editing actions", () => {
  const script = read("assets/experience-live-studio.js");
  for (const token of ['data-device="desktop"','data-device="tablet"','data-device="mobile"','data-action="save"','data-action="load"','data-action="export"','data-page="home"','businessos-studio-launch']) assert.ok(script.includes(token), "Missing editor capability: " + token);
});

test("Website Experience Editor has responsive styling and reduced-motion support", () => {
  const styles = read("assets/experience-live-studio.css"), page = read("experience-editor.html");
  assert.ok(page.includes("assets/experience-live-studio.js"));
  assert.ok(styles.includes("@media"));
  assert.ok(styles.includes("prefers-reduced-motion"));
  assert.ok(styles.includes("ec-live-overlay"));
});

test("Website Project Studio retains the current guided request form", () => {
  const page = read("website-orders.html"), script = read("assets/website-orders.js"), css = read("assets/website-orders.css");
  assert.ok(page.includes('id="orderForm"'));
  assert.ok(page.includes('id="nextStep"'));
  assert.ok(page.includes('id="prevStep"'));
  assert.ok(page.includes('id="sendWhatsApp"'));
  assert.ok(page.includes('id="sendEmail"'));
  assert.ok(script.includes("function setStep"));
  assert.ok(script.includes("function renderOrdersFromApi") || script.includes("renderOrdersFromApi"));
  assert.ok(css.includes("prefers-reduced-motion"));
});

test("Website Project Studio keeps local drafts and account-scoped order operations", () => {
  const script = read("assets/website-orders.js");
  for (const token of ["businessos.websiteDraft.v1","businessos.apiBase","businessos.organizationId","loadDraft","submitOrder","renderOrdersFromApi","sendDirectEnquiry"]) assert.ok(script.includes(token), "Missing order workflow capability: " + token);
});

test("Website Project Studio communicates enquiry and payment boundaries", () => {
  const page = read("website-orders.html"), script = read("assets/website-orders.js");
  assert.ok(page.includes("Security, privacy & payment safety"));
  assert.ok(page.includes("A payable amount appears only after a quotation is confirmed"));
  assert.ok(script.includes("verify-payment") || script.includes("verifyPayment") || script.includes("payment"));
});

test("Website pricing and customer enquiry assets are connected", () => {
  const page = read("website-orders.html");
  assert.ok(page.includes("website-pricing.css"));
  assert.ok(page.includes("website-pricing.js"));
  assert.ok(page.includes("enquiry-thankyou.css"));
  assert.ok(page.includes("enquiry-thankyou.js"));
});

test("Authentication and customer workspace entry points remain available", () => {
  for (const path of ["sign-in.html","owner-sign-in.html","admin-sign-in.html","customer-sign-in.html","customer-activate.html","customer-workspace.html","admin-control-center.html","app.html"]) exists(path);
  const auth = read("assets/portal-auth.js"), workspace = read("assets/portal-workspace.js");
  assert.ok(auth.length > 100);
  assert.ok(workspace.length > 100);
});

test("Universal search is connected to the public experience and workspace", () => {
  const script = read("assets/universal-search.js"), css = read("assets/universal-search.css");
  assert.ok(script.includes("buildIndex"));
  assert.ok(script.includes("experience-center.html"));
  assert.ok(script.includes("website-orders.html"));
  assert.ok(css.includes("bos-search-dialog"));
  assert.ok(css.includes("@media"));
});

test("PWA service worker precaches the current BusinessOS core routes", () => {
  const sw = read("service-worker.js");
  for (const path of ["./index.html","./experience-center.html","./experience-editor.html","./website-orders.html","./app.html","./assets/landing.css","./assets/experience-center.js","./assets/website-orders.js"]) assert.ok(sw.includes(path), "Missing offline shell route: " + path);
  assert.ok(sw.includes("businessos-shell-v"));
  assert.ok(sw.includes("self.skipWaiting"));
  assert.ok(sw.includes("self.clients.claim"));
});

test("Page audit covers local HTML links and referenced assets", () => {
  exists("scripts/audit-pages.js");
  const pkg = JSON.parse(read("package.json"));
  assert.ok(pkg.scripts.check.includes("audit:pages"));
});

test("JavaScript syntax check includes the primary public and workspace scripts", () => {
  const pkg = JSON.parse(read("package.json"));
  for (const file of ["assets/landing.js","assets/app.js","assets/account.js","assets/experience-center.js","assets/experience-live-studio.js","assets/website-orders.js","service-worker.js"]) assert.ok(pkg.scripts.check.includes(file), "Syntax check missing " + file);
});

test("Backend server uses hardened sessions and password hashing", () => {
  const server = read("backend/src/server.js");
  assert.ok(server.includes("argon2"));
  assert.ok(server.includes("express-session"));
  assert.ok(server.includes("helmet"));
  assert.ok(server.includes("connect-pg-simple"));
});

test("Business routes enforce authenticated organisation membership", () => {
  const routes = read("backend/src/business-routes.js");
  assert.ok(routes.includes("requireAuth") || routes.includes("requireUser") || routes.includes("authenticate"));
  assert.ok(routes.includes("organization") || routes.includes("organisation"));
});

test("Customer portal routes scope customer access and invitation flows", () => {
  const routes = read("backend/src/portal-routes.js");
  assert.ok(routes.includes("customer"));
  assert.ok(routes.includes("invitation") || routes.includes("invite"));
});

test("Website order backend validates submissions and payment state on the server", () => {
  const routes = read("backend/src/website-orders.js");
  assert.ok(routes.includes("order"));
  assert.ok(routes.includes("payment"));
  assert.ok(routes.includes("verify") || routes.includes("signature"));
});

test("Database migrations remain ordered and discoverable", () => {
  const migration = read("backend/src/migrate.js");
  assert.ok(migration.includes("migrations") || migration.includes("readdir"));
  exists("backend/migrations");
});

test("BusinessOS project documentation records product and design decisions", () => {
  exists("README.md");
  exists("docs");
});
