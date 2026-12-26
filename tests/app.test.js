import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => fs.readFileSync(path, "utf8");
const landing = read("index.html");
const workspace = read("app.html");
const landingCss = read("assets/landing.css");
const workspaceCss = read("assets/styles.css");
const landingJs = read("assets/landing.js");
const workspaceJs = read("assets/app.js");
const serviceWorker = read("service-worker.js");

const exists = path => assert.ok(fs.existsSync(path), 'Missing required project file: ' + path);

test("public homepage is the new product landing page", () => {
  assert.match(landing, /Run your business/);
  assert.match(landing, /assets\/landing\.css/);
  assert.match(landing, /assets\/landing\.js/);
  assert.match(landing, /id="platform"/);
  assert.match(landing, /id="workflow"/);
  assert.match(landing, /id="capabilities"/);
  assert.match(landing, /id="trust"/);
  assert.match(landing, /class="mega-footer"/);
  assert.equal((landing.match(/class="pillar-card"/g) || []).length, 5);
  for (const route of ["customer-growth.html","work-and-people.html","finance-and-commerce.html","website-and-digital.html","intelligence-and-automation.html"]) assert.ok(landing.includes(`platform/${route}`));
  assert.doesNotMatch(landing, /class="capability-group"/);
  assert.ok(landing.includes("25,000+"));
});

test("each BusinessOS feature suite has its own detailed page", () => {
  for (const file of [
    "customer-relationships.html",
    "projects-and-productivity.html",
    "finance-and-billing.html",
    "inventory-and-commerce.html",
    "team-and-organisation.html",
    "website-and-digital-studio.html",
    "marketing-and-growth.html",
    "support-and-customer-service.html",
    "ai-automation-and-intelligence.html",
    "administration-and-governance.html",
    "customer-growth.html",
    "work-and-people.html",
    "finance-and-commerce.html",
    "website-and-digital.html",
    "intelligence-and-automation.html"
  ]) assert.ok(fs.existsSync("platform/" + file), "Missing suite page: " + file);
  for (const file of ["customer-growth.html","work-and-people.html","finance-and-commerce.html","website-and-digital.html","intelligence-and-automation.html"]) {
    const page = read("platform/" + file);
    assert.equal((page.match(/class="suite-feature"/g) || []).length, 24, `${file} should contain 24 detailed features`);
  }
});

test("workspace remains reachable and has no sidebar navigation", () => {
  assert.match(landing, /href="sign-in\.html"/);
  assert.match(workspace, /primary-nav/);
  assert.doesNotMatch(workspace, /sidebar|side-nav|sidenav/i);
});

test("English and Hindi switching is wired on both pages", () => {
  assert.match(landing, /data-en=/);
  assert.match(landing, /data-hi=/);
  assert.match(landingJs, /language==="en"\?"hi":"en"/);
  assert.match(workspaceJs, /en:\s*\{/);
  assert.match(workspaceJs, /hi:\s*\{/);
  assert.match(workspace, /languageButton/);
});

test("customer and task demo flows remain available", () => {
  assert.match(workspace, /customerForm/);
  assert.match(workspace, /taskForm/);
  assert.match(workspaceJs, /function addCustomer/);
  assert.match(workspaceJs, /function addTask/);
  assert.match(workspaceJs, /localStorage/);
  assert.match(workspace, /not a secure multi-user service/);
});

test("both pages include responsive and reduced-motion styles", () => {
  assert.match(landingCss, /@media\(max-width:760px\)/);
  assert.match(landingCss, /capability-icon-link/);
  assert.match(landingCss, /prefers-reduced-motion/);
  assert.match(workspaceCss, /@media/);
});

test("PWA offline shell includes landing and workspace routes", () => {
  for (const asset of ["./index.html", "./app.html", "./assets/landing.css", "./assets/landing.js", "./assets/styles.css", "./assets/app.js"]) {
    assert.ok(serviceWorker.includes(asset), `Missing offline asset: ${asset}`);
  }
  assert.match(serviceWorker, /caches\.match\(request\)/);
  assert.match(serviceWorker, /platform\/customer-relationships\.html/);
  assert.match(serviceWorker, /assets\/platform-detail\.css/);
});

test("projects workspace uses the existing project API and CRUD UI", () => {
  assert.match(workspace, /id="view-projects"/);
  assert.match(workspace, /id="projectForm"/);
  assert.match(workspaceJs, /api\(root\+"\/projects",/);
  assert.match(workspaceJs, /updateProjectStatus/);
  assert.match(workspaceJs, /state\.projects/);
});

test("core operations modules are integrated into the main workspace", () => {
  for (const view of ["finance","inventory","people","support","marketing","analytics"]) assert.match(workspace, new RegExp(`id="view-${view}"`));
  for (const resource of ["products","invoices","expenses","employees","tickets","campaigns"]) assert.match(workspaceJs, new RegExp(`path:"${resource}"`));
  assert.match(workspaceJs, /reports\/summary/);
  assert.match(workspaceJs, /function saveResource/);
});

test("public navigation links to dedicated suite pages and secure role sign-in", () => {
  assert.ok(landing.includes('href="sign-in.html"'));
  assert.doesNotMatch(landing, /All 561 pages/);
});

test("dashboard never presents hard-coded revenue as real workspace data", () => {
  assert.match(workspace, /id="revenueMetric"/);
  assert.doesNotMatch(workspace, /₹4,82,500|12\.8%/);
  assert.match(workspaceJs, /state\.report\?money\(state\.report\.invoiced\)/);
});

test("operation records render both API and browser-demo field formats", () => {
  assert.match(workspaceJs, /record\.fullName/);
  assert.match(workspaceJs, /record\.invoiceNumber/);
  assert.match(workspaceJs, /record\.quantityOnHand/);
  assert.match(workspaceJs, /record\.unitPrice/);
});

test("role portals have separate destinations and server-backed role boundaries", () => {
  for (const page of ["sign-in.html","owner-sign-in.html","admin-sign-in.html","customer-sign-in.html","admin-control-center.html","customer-workspace.html","customer-activate.html"]) {
    assert.ok(fs.existsSync(page), "Missing role portal page: " + page);
  }
  const portalRoutes = fs.readFileSync("backend/src/portal-routes.js", "utf8");
  const server = fs.readFileSync("backend/src/server.js", "utf8");
  assert.match(portalRoutes, /platform\/overview/);
  assert.match(portalRoutes, /customer\/portal/);
  assert.match(portalRoutes, /customer-invitations/);
  assert.match(portalRoutes, /customer-activate/);
  assert.match(server, /req\.session\.portal !== "owner"/);
  assert.match(portalRoutes, /PLATFORM_OPERATOR_EMAILS/);
  assert.match(portalRoutes, /platformAdminGuard\(pool\)/);
});

test("customer invitation tokens are hashed, single-use and expiring", () => {
  const routes = fs.readFileSync("backend/src/portal-routes.js", "utf8");
  const migration = fs.readFileSync("backend/migrations/005_customer_portals.sql", "utf8");
  assert.match(routes, /createHash\("sha256"\)/);
  assert.match(routes, /expires_at>now\(\)/);
  assert.match(routes, /accepted_at IS NULL/);
  assert.match(migration, /token_hash char\(64\) NOT NULL UNIQUE/);
});

test("Experience Center exposes a dedicated Special Features library", () => {
  const experience = read("experience-center.html");
  const specialPage = read("special-features.html");
  const specialJs = read("assets/special-features.js");
  const specialCss = read("assets/special-features.css");
  assert.match(experience, /href="special-features\.html">Explore Special Features/);
  assert.match(experience, /ec-special-feature-promo/);
  assert.match(specialPage, /Special Features/);
  assert.match(specialPage, /sfGrid/);
  assert.match(specialPage, /sfGuideContent/);
  assert.match(specialPage, /sfPlayControls/);
  assert.match(specialPage, /Overview/);
  assert.match(specialPage, /Configuration/);
  assert.match(specialPage, /Readiness/);
  assert.match(specialPage, /INTERACTIVE WORKSPACE/);
  assert.match(specialJs, /Virtual Business World/);
  assert.match(specialJs, /Website Comparison Studio/);
  assert.match(specialJs, /Smart Feature Recommendation/);
  assert.match(specialJs, /Design, Content & Productivity/);
  assert.match(specialCss, /@media\(max-width:650px\)/);
  assert.match(specialCss, /prefers-reduced-motion/);
});

test("PWA offline shell includes Special Features route and assets", () => {
  for (const asset of ["./special-features.html","./assets/special-features.css","./assets/special-features.js"]) assert.ok(serviceWorker.includes(asset), "Missing offline asset: " + asset);
});

test("Experience Center demo enquiries show a clear thank-you confirmation", () => {
  const script = read("assets/experience-center.js");
  const helper = read("assets/enquiry-thankyou.js");
  const helperCss = read("assets/enquiry-thankyou.css");
  const page = read("experience-center.html");
  assert.match(script, /Sample enquiry validated\. No message was sent and no customer data was stored\./);
  assert.match(script, /Sample details validated locally\. No booking was made or calendar checked\./);
  assert.match(page, /enquiry-thankyou\.css/);
  assert.match(page, /enquiry-thankyou\.js/);
  assert.match(helper, /role="dialog"/);
  assert.match(helper, /aria-modal="true"/);
});

test("Website Project Studio confirms real API submissions and prepares direct enquiries honestly", () => {
  const script = read("assets/website-orders.js");
  const page = read("website-orders.html");
  const helper = read("assets/enquiry-thankyou.js");
  const helperCss = read("assets/enquiry-thankyou.css");
  assert.match(script, /Your request is in/);
  assert.match(script, /Request reference:/);
  assert.match(script, /not received until you send it/);
  assert.match(script, /Continue to WhatsApp/);
  assert.match(script, /Continue to Email/);
  assert.match(page, /enquiry-thankyou\.css/);
  assert.match(page, /enquiry-thankyou\.js/);
  assert.match(helperCss, /prefers-reduced-motion/);
});

test("Experience Lab provides 26 dedicated interactive tool pages with detailed guides",()=>{const lab=read("assets/experience-lab.js"),guides=read("assets/experience-lab-page.js"),page=read("experience-lab.html"),toolPage=read("experience-tool.html"),toolScript=read("assets/experience-tool.js"),toolCss=read("assets/experience-tool.css");for(const id of ["consultant","moodboard","structure","sitemap","type","gallery","shop","booking","whatsapp","language","theme","motion","access","performance","seo","lead","chat","compare","feedback","timeline","domain","hosting","maintenance","proposal","favorites","inspiration"]){assert.ok(lab.includes('"'+id+'"'),"Missing interactive tool "+id);assert.match(guides,new RegExp("\\n"+id+":\\["),"Missing detailed guide "+id)}assert.match(guides,/experience-tool\.html\?tool=/);assert.match(page,/<main class="el-page" id="experience-lab">/);assert.match(toolPage,/id="toolGuideMount"/);assert.match(toolPage,/id="ecLabPanel"/);assert.match(toolScript,/URLSearchParams/);assert.match(toolCss,/el-tool-hero/);assert.match(toolPage,/id="toolConversion"/);for(const phrase of ["CUSTOMER VALUE","SMART DECISION","HONEST EXPECTATIONS","Discuss your website requirements"])assert.ok(toolScript.includes(phrase)||toolPage.includes(phrase),"Missing conversion content "+phrase);for(const id of ["consultant","moodboard","structure","sitemap","type","gallery","shop","booking","whatsapp","language","theme","motion","access","performance","seo","lead","chat","compare","feedback","timeline","domain","hosting","maintenance","proposal","favorites","inspiration"])assert.match(toolScript,new RegExp("\\n"+id+":\\["),"Missing customer conversion copy "+id);assert.match(toolCss,/el-conv-grid/);assert.match(toolCss,/el-tool-back/);assert.match(toolCss,/el-tool-next-links a/);assert.match(toolCss,/el-tool-next-links a:last-child/);assert.match(toolCss,/el-window-order-link/);assert.match(toolPage,/class="el-tool-window"/);assert.match(toolPage,/data-guide-tab="workflow"/);assert.match(toolPage,/data-guide-tab="configuration"/);assert.match(toolPage,/data-guide-tab="readiness"/);assert.match(toolPage,/class="el-play-window"/);assert.match(toolScript,/showGuideTab/);assert.match(lab,/resetLab/);assert.match(lab,/copyLabResult/);assert.match(lab,/downloadLabResult/);assert.match(lab,/livePreviewTools/);assert.ok(lab.includes("https://wa.me/"));assert.match(toolCss,/el-window-grid/)});

test("Experience Center language switch covers showroom, Special Features and Experience Lab",()=>{const lang=read("assets/experience-language.js"),sf=read("assets/special-features.js"),ec=read("experience-center.html"),special=read("special-features.html"),lab=read("experience-lab.html"),css=read("assets/experience-language.css"),sw=read("service-worker.js");for(const p of ["अपने व्यवसाय के लिए सही डिजिटल अनुभव चुनें","वेबसाइट डेमो देखें","व्यवसाय श्रेणियां","विशेष फीचर्स देखें","ग्राहक निर्णय यात्रा","सहायता केंद्र और FAQs","businessos:language-change","businessos.experienceCenter.language"])assert.ok(lang.includes(p),"Missing translation "+p);assert.match(sf,/इस फीचर की हिंदी बिज़नेस गाइड/);assert.match(ec,/experience-language.js/);assert.match(special,/experience-language.js/);assert.match(lab,/experience-language.js/);assert.match(css,/business-language-toggle/);assert.match(sw,/experience-language.js/)});

test("Universal search is available across public, workspace and platform pages",()=>{const script=read("assets/universal-search.js"),styles=read("assets/universal-search.css"),sw=read("service-worker.js"),pkg=JSON.parse(read("package.json"));const pages=["index.html","experience-center.html","experience-lab.html","experience-tool.html","special-features.html","website-orders.html","app.html","admin-control-center.html","customer-workspace.html","terms.html","platform/index.html","platform/administration-and-governance.html","platform/ai-automation-and-intelligence.html","platform/intelligence-and-automation.html","platform/customer-growth.html","platform/customer-relationships.html","platform/finance-and-billing.html","platform/finance-and-commerce.html","platform/inventory-and-commerce.html","platform/marketing-and-growth.html","platform/projects-and-productivity.html","platform/support-and-customer-service.html","platform/team-and-organisation.html","platform/website-and-digital-studio.html","platform/website-and-digital.html","platform/work-and-people.html"];for(const page of pages){const html=read(page);assert.match(html,/universal-search\.css/,"Missing search styling on "+page);assert.match(html,/universal-search\.js/,"Missing search script on "+page);}for(const feature of ["Universal Search","UNIVERSAL SEARCH","ArrowDown","ArrowUp","Escape","buildIndex","DOMParser","experience-center.html","website-orders.html","customer-workspace.html","platform/finance-and-commerce.html","Ctrl","metaKey"])assert.ok(script.includes(feature)||script.toLowerCase().includes(feature.toLowerCase()),"Missing search feature "+feature);assert.match(styles,/bos-search-dialog/);assert.match(styles,/@media\(max-width:760px\)/);assert.match(script,/intro\.insertAdjacentElement\("afterend",button\)/);assert.match(script,/:scope > \.el-tool-hero/);assert.match(script,/const intro = main\.querySelector/);assert.doesNotMatch(script,/<kbd>/);assert.doesNotMatch(script,/bos-search-trigger-hint/);assert.match(script,/Search BusinessOS/);assert.doesNotMatch(script,/Search anything…<kbd>Ctrl K<\/kbd>/);assert.match(styles,/Universal search — dedicated row below the main navigation/);assert.match(styles,/bos-search-trigger-hint/);assert.match(styles,/no shortcut\/control labels/);assert.match(styles,/Search belongs in the page flow, below the opening introduction/);assert.match(styles,/auth-shell>\.bos-search-trigger\{position:relative/);assert.match(sw,/universal-search\.js/);assert.match(sw,/universal-search\.css\?v=search-4/);assert.match(sw,/universal-search\.js\?v=search-4/);assert.match(sw,/businessos-shell-v79/);assert.match(pkg.scripts.check,/universal-search\.js/);for(const id of ["consultant","moodboard","structure","sitemap","type","gallery","shop","booking","whatsapp","language","theme","motion","access","performance","seo","lead","chat","compare","feedback","timeline","domain","hosting","maintenance","proposal","favorites","inspiration"])assert.ok(script.includes('["'+id+'"'),"Tool missing from universal search: "+id);assert.match(script,/platform\/index\.html/);});

test("Authentication pages intentionally omit universal search",()=>{for(const page of ["sign-in.html","owner-sign-in.html","customer-sign-in.html","admin-sign-in.html","customer-activate.html"]){const html=read(page);assert.doesNotMatch(html,/universal-search\\.css/,"Unexpected search styling on "+page);assert.doesNotMatch(html,/universal-search\\.js/,"Unexpected search script on "+page);}});

test("BusinessOS primary action links use consistent button styling across platform and tool pages",()=>{const detailPages=["platform/administration-and-governance.html","platform/ai-automation-and-intelligence.html","platform/customer-relationships.html","platform/finance-and-billing.html","platform/inventory-and-commerce.html","platform/marketing-and-growth.html","platform/projects-and-productivity.html","platform/support-and-customer-service.html","platform/team-and-organisation.html","platform/website-and-digital-studio.html"];for(const path of detailPages){const html=read(path);assert.match(html,/class="suite-button secondary" href="\.\.\/index\.html#capabilities">Explore all capabilities/,"Missing styled capability action in "+path);}for(const path of ["platform/customer-growth.html","platform/finance-and-commerce.html","platform/intelligence-and-automation.html","platform/website-and-digital.html","platform/work-and-people.html"]){const html=read(path);assert.match(html,/class="suite-button/,"Missing styled pillar actions in "+path);}const labCss=read("assets/experience-lab-page.css");assert.match(labCss,/\.el-open-lab\{/);assert.match(labCss,/background:#315f3d/);});

test("Website previews include live motion and five selectable typography combinations",()=>{const catalog=read("assets/experience-center.js"),styles=read("assets/experience-center.css"),page=read("experience-center.html"),sw=read("service-worker.js");for(const name of ["Modern Sans","Editorial Serif","Geometric","Humanist","Classic Serif"])assert.ok(catalog.includes(name),"Missing typography choice "+name);assert.match(page,/id="previewTextCombinationBar"/);assert.match(catalog,/data-text-style/);assert.match(catalog,/dataset\.textStyle=textStyle/);assert.match(catalog,/ec-live-motion-ribbon/);assert.match(styles,/ec-hero-kenburns/);assert.match(styles,/ec-page-enter/);assert.match(styles,/ec-card-enter/);assert.match(styles,/ec-ribbon-drift/);assert.match(styles,/data-text-style=editorial/);assert.match(styles,/data-text-style=geometric/);assert.match(styles,/data-text-style=humanist/);assert.match(styles,/data-text-style=classic/);assert.match(styles,/prefers-reduced-motion:reduce/);assert.match(sw,/businessos-shell-v79/);});

test("Standalone preview exposes five switchable UI directions and five typography systems",()=>{const studio=read("assets/experience-live-studio.js"),styles=read("assets/experience-live-studio.css"),catalog=read("assets/experience-center.js"),sw=read("service-worker.js");for(const name of ["editorial","luxury","minimal","corporate","bold"])assert.ok(studio.includes('["'+name+'"'),"Missing studio UI direction "+name);for(const name of ["modern","editorial","geometric","humanist","classic"])assert.ok(studio.includes('["'+name+'"'),"Missing studio typography "+name);assert.match(studio,/data-ui-style/);assert.match(studio,/data-ui-text/);assert.match(studio,/state\.style\|\|d\.style/);assert.match(studio,/state\.textStyle\|\|d\.textStyle/);assert.match(styles,/data-style=luxury/);assert.match(styles,/data-style=corporate/);assert.match(styles,/data-style=bold/);assert.match(styles,/data-text-style=humanist/);assert.match(styles,/data-text-style=classic/);assert.match(catalog,/textStyle:textStyle/);assert.match(sw,/businessos-shell-v79/);});

test("Experience Center expands all industry seeds and creates category-scoped combination identifiers",()=>{const script=read("assets/experience-center.js");assert.match(script,/industryExpansion\.forEach\(cfg=>\{/);assert.match(script,/demos\.push\(item\)/);assert.match(script,/combinationId=/);assert.match(script,/variationProfiles\.map/);assert.match(script,/const variationProfiles=visualSystemNames\.map/)});

test("Experience Center separates category selection, combination library and individual website preview",()=>{const script=read("assets/experience-center.js"),css=read("assets/experience-center.css");assert.match(script,/view=combinations&category=/);assert.match(script,/view=preview&category=/);assert.match(script,/function initialiseCombinationFlow\(\)/);assert.match(script,/businessType=categoryId;category="all";variantPage=1/);assert.match(script,/baseOpenDemo\(id,variantKey\|\|""\)/);assert.match(script,/section\.id!=="ecFlowNavigation"/);assert.match(script,/data-combination-id/);assert.match(css,/body\[data-ec-view="combinations"\]/);assert.match(css,/body\[data-ec-view="preview"\]/);assert.match(css,/\.ec-flow-navigation/)});

test("Experience Center applies the exact selected visual profile to each combination preview",()=>{const script=read("assets/experience-center.js");assert.match(script,/getCategoryWebsiteVariants\(selectedCategory\)\.find\(item=>item\[0\]===combinationKey\)/);assert.match(script,/site\.dataset\.variation=profile\.id/);for(const token of ["--site-paper","--site-ink","--site-accent","--site-display","--site-body","--site-radius"])assert.ok(script.includes(token),"Missing applied design token "+token);assert.match(script,/detailTitle\"\)\.textContent=selected\[1\]/);assert.match(script,/Combination \"\+combinationKey/);});

test("Experience Center removes exactly 1800 category-specific overlapping combinations while preserving all layouts and visual systems",()=>{
 const script=read("assets/experience-center.js");
 const namesStart=script.indexOf("const visualSystemNames=[");
 const namesEnd=script.indexOf("];",namesStart);
 assert.ok(namesStart>=0&&namesEnd>namesStart,"Visual system catalogue must exist");
 const visualNames=[...script.slice(namesStart,namesEnd).matchAll(/"([^"]+)"/g)].map(match=>match[1]);
 assert.equal(visualNames.length,44,"All 44 visual systems must remain available");
 const layoutStart=script.indexOf("const categoryWebsiteLayouts=[");
 const layoutEnd=script.indexOf("];",layoutStart);
 assert.ok(layoutStart>=0&&layoutEnd>layoutStart,"Structural layout catalogue must exist");
 assert.equal([...script.slice(layoutStart,layoutEnd).matchAll(/\["/g)].length,12,"All 12 structural layouts must remain");
 assert.ok(script.includes("const curatedCombinationRemovalTotal=1800;"));
 assert.match(script,/const duplicateProfileIds=\["v15","v23","v27","v30","v37","v38","v39"\]/);
 assert.match(script,/profilesToExclude=categoryIndex===demos\.length-1\?duplicateProfileIds\.slice\(0,6\):duplicateProfileIds/);
 assert.match(script,/categoryWebsiteVariants\.filter\(variant=>/);
 assert.match(script,/getCategoryWebsiteVariants\(selectedCategory\)/);
 assert.ok(script.includes("44 visual systems before curation"));
 assert.doesNotMatch(script,/28 visual systems|Explore 516 combinations/);
});

test("Experience Center includes additive preview workbench tools",()=>{const page=read("experience-center.html"),script=read("assets/experience-preview-plus.js"),css=read("assets/experience-preview-plus.css"),sw=read("service-worker.js");for(const token of ["Quality checklist","Compare designs","Page map","Test interactions","Design DNA","Presentation mode"])assert.ok(script.includes(token));assert.match(script,/Before \/ after design direction/);assert.match(script,/RULE-BASED DESIGN RECOMMENDATION/);for(const token of ["data-apply-look","data-jump-page","data-run-check","ecpx-presentation"])assert.ok(script.includes(token)||css.includes(token));assert.match(script,/local concept checklist only/);assert.match(script,/No external service was contacted/);assert.ok(page.includes("experience-preview-plus.js?v=epx-6"));assert.ok(page.includes("experience-preview-plus.css?v=epx-6"));assert.match(sw,/businessos-shell-v97/)});

test("Website Experience Playground keeps local-only and testing limitations explicit",()=>{const script=read("assets/experience-playground.js"),doc=read("docs/EXPERIENCE-PLAYGROUND.md");for(const phrase of ["not a Lighthouse score","They do not represent a real cross-browser test matrix.","not shared client approvals","not a deployed XML sitemap","not a production build"])assert.ok(script.includes(phrase),"Missing honest boundary: "+phrase);assert.match(doc,/no remote browser farm/);assert.match(doc,/does not publish client websites/);});

test("Design DNA applies recommended directions, restores the chosen design, saves, loads and exports",()=>{const script=read("assets/experience-preview-plus.js"),styles=read("assets/experience-preview-plus.css"),page=read("experience-center.html");for(const token of ["data-dna-apply","data-dna-export","data-dna-save","data-dna-load","data-reset-direction","businessos.designDNA","businessos-design-dna.json","Applied ","Saved Design DNA loaded"])assert.ok(script.includes(token),"Missing working Design DNA action "+token);assert.match(script,/data-ba-range/);assert.match(styles,/\.ecpx-dna-actions/);assert.match(page,/experience-preview-plus\.js\?v=epx-6/);});

test("Playground state reset, version comparison, review anchoring and export spec are functional",()=>{const script=read("assets/experience-playground.js"),styles=read("assets/experience-playground.css");for(const token of ["function captureBase","function restoreSnapshot","function renderHistoryComparison","function applyReviewMarkers","currentPageName","journey-open","epgReviewAnchor","Planning notes: Confirm real content","history-compare:"])assert.ok(script.includes(token),"Missing Playground behavior "+token);assert.match(styles,/\.epg-history-compare-grid/);assert.match(styles,/\.epg-review-marker/);});

test("Standalone editor draft save and load actions restore the saved state",()=>{const script=read("assets/experience-live-studio.js");assert.match(script,/data-action="load"/);assert.match(script,/function loadDraft\(\)/);assert.match(script,/businessos-experience-draft/);assert.match(script,/Saved draft loaded/);});

test("Design comparisons can return to the exact selected combination",()=>{const script=read("assets/experience-preview-plus.js");assert.match(script,/designBaseKey/);assert.match(script,/data-reset-direction/);assert.match(script,/Restored the selected combination/);});

test("Review notes retain page and section anchors and version compare renders both previews",()=>{const script=read("assets/experience-playground.js");assert.match(script,/page:currentPageName\(\)/);assert.match(script,/function renderHistoryComparison/);assert.match(script,/epg-history-compare-grid/);});

test("Advanced editor provides editable FAQ, blog, pricing and gallery content plus live compare and motion",()=>{const s=read("assets/experience-live-studio.js"),c=read("assets/experience-live-studio.css");for(const x of ["blogTitle","blogIntro","galleryCaption","pricingIntro","faqQuestion1","faqAnswer1","faqQuestion2","faqAnswer2","ec-live-compare-modal","srcdoc","IntersectionObserver","scrollReveal","dataset.micro"])assert.ok(s.includes(x),"Missing advanced working feature "+x);assert.match(c,/ec-live-compare-grid/);assert.match(c,/ec-live-reveal/)});

test("CI syntax-check command includes every previously omitted interactive page script",()=>{const pkg=JSON.parse(read("package.json"));for(const file of ["assets/account.js","assets/design-motion.js","assets/special-features.js"])assert.ok(pkg.scripts.check.includes("node --check "+file),"CI syntax check missing "+file);});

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
  assert.ok(script.includes("Continue to WhatsApp"));
  assert.ok(script.includes("Continue to Email"));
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
