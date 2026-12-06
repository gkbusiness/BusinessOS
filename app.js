const modules = [
 ["⌂","Public BusinessOS Platform","Marketing website, services, pricing, demos, enquiries and verified portfolio."],
 ["▦","Universal Admin Control Center","Platform configuration, users, permissions, approvals, governance and audit."],
 ["◎","Customer Experience Platform","Customer portal, projects, proposals, files, support and approvals."],
 ["◈","Staff Workspace","Assigned work, role-scoped operations, collaboration and reporting."],
 ["✧","Website & Digital Experience Studio","Responsive websites, visual editing, CMS, SEO, commerce and booking."],
 ["▤","BusinessOS Experience Center","Interactive demos, design galleries, feature explorer and quality lab."],
 ["✦","AI Enterprise Intelligence","AI gateway, specialist agents, knowledge retrieval, evaluation and governance."],
 ["↗","Growth OS","Marketing workflows, content operations, campaign insights and growth planning."],
 ["⌕","Sales Intelligence Suite","Ethical sales preparation, customer context, proposals and follow-up."],
 ["⇢","Smart Order & Guidance Center","Requirements, plan selection, transparent quote, approval and onboarding."],
 ["▣","BusinessOS Academies","Separate internal Growth Academy and customer User Academy."],
 ["⬡","Enterprise Infrastructure & Governance","Security, privacy, backup, continuity, integrations and release control."],
 ["⌘","Master Requirements Vault","Traceable requirements, ownership, dependencies and implementation status."],
 ["◉","Financial Intelligence Center","Financial visibility, invoices, costs, forecasts and controlled reporting."],
 ["♡","Customer Success Intelligence","Onboarding, support health, feedback, retention and customer outcomes."],
 ["⌁","Vendor & Integration Management","Approved integrations, credentials vault design, contracts and health monitoring."],
 ["⚗","Product Experimentation Lab","Controlled experiments, feedback, feature flags and measured outcomes."],
 ["⌗","Developer & API Documentation Center","Versioned docs, integration guides, changelogs and developer resources."]
];
const grid=document.getElementById("moduleGrid");
modules.forEach(([icon,title,desc])=>{
 const card=document.createElement("article");card.className="module-card";
 card.innerHTML=`<div class="module-icon" aria-hidden="true">${icon}</div><h3></h3><p></p><span class="tag">PLANNED · SPECIFICATION</span>`;
 card.querySelector("h3").textContent=title;card.querySelector("p").textContent=desc;grid.appendChild(card);
});
const translations={
 en:{navPlatform:"Platform",navModules:"Modules",navRoadmap:"Roadmap",explore:"Explore platform",eyebrow:"THE BUSINESS OPERATING SYSTEM",heroTitle:'One connected workspace.<br><span>More control over business.</span>',heroDescription:"A unified platform concept for websites, customers, projects, growth, intelligence and day-to-day operations.",exploreModules:"Explore modules",readBlueprint:"Read master blueprint",prototypeNote:"Foundation preview · Planned features are clearly labelled",modulesTitle:"A connected set of business modules",modulesDescription:"This directory records the intended scope. Cards marked Planned are specifications, not working software.",roadmapTitle:"From foundation to reliable platform",roadmapDescription:"Build in dependency order. Security and quality are part of the product, not last-minute add-ons."},
 hi:{navPlatform:"प्लेटफ़ॉर्म",navModules:"मॉड्यूल",navRoadmap:"रोडमैप",explore:"प्लेटफ़ॉर्म देखें",eyebrow:"बिज़नेस ऑपरेटिंग सिस्टम",heroTitle:'एक जुड़ा हुआ वर्कस्पेस।<br><span>बिज़नेस पर बेहतर नियंत्रण।</span>',heroDescription:"वेबसाइट, ग्राहक, प्रोजेक्ट, ग्रोथ, इंटेलिजेंस और रोज़मर्रा के कामों के लिए एकीकृत प्लेटफ़ॉर्म की रूपरेखा।",exploreModules:"मॉड्यूल देखें",readBlueprint:"मास्टर ब्लूप्रिंट पढ़ें",prototypeNote:"फाउंडेशन प्रीव्यू · नियोजित फीचर स्पष्ट रूप से चिह्नित हैं",modulesTitle:"आपस में जुड़े बिज़नेस मॉड्यूल",modulesDescription:"यह सूची प्रस्तावित दायरा दिखाती है। Planned का अर्थ है specification, तैयार सॉफ्टवेयर नहीं।",roadmapTitle:"फाउंडेशन से भरोसेमंद प्लेटफ़ॉर्म तक",roadmapDescription:"निर्भरताओं के क्रम में निर्माण करें। सुरक्षा और गुणवत्ता शुरुआत से उत्पाद का हिस्सा हैं।"}
};
let lang="en";
document.getElementById("languageToggle").addEventListener("click",()=>{lang=lang==="en"?"hi":"en";document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});document.getElementById("languageToggle").textContent=lang==="en"?"हिंदी":"English";});
document.getElementById("themeToggle").addEventListener("click",()=>document.body.classList.toggle("light"));
const menu=document.createElement("nav");menu.className="mobile-nav";menu.hidden=true;menu.innerHTML='<a href="#platform">Platform</a><a href="#modules">Modules</a><a href="#roadmap">Roadmap</a>';document.querySelector("header").after(menu);
document.getElementById("menuToggle").addEventListener("click",()=>menu.hidden=!menu.hidden);
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.hidden=true));
document.getElementById("year").textContent=new Date().getFullYear();
