(() => {
"use strict";
const root=document.documentElement;
const menu=document.getElementById("menu-toggle");
const nav=document.getElementById("mobile-nav");
const theme=document.getElementById("theme-toggle");
const language=document.getElementById("language-toggle");
const year=document.getElementById("year");
if(year) year.textContent=String(new Date().getFullYear());

const closeMenu=()=>{
 if(!menu||!nav)return;
 nav.classList.remove("open");
 menu.setAttribute("aria-expanded","false");
 menu.setAttribute("aria-label","Open navigation");
 menu.textContent="☰";
};
if(menu&&nav){
 menu.addEventListener("click",()=>{
  const open=menu.getAttribute("aria-expanded")!=="true";
  menu.setAttribute("aria-expanded",String(open));
  menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  menu.textContent=open?"×":"☰";
  nav.classList.toggle("open",open);
 });
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
 document.addEventListener("click",e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
}

const applyTheme=value=>{
 root.classList.toggle("dark-theme",value==="dark");
 if(theme){
  theme.textContent=value==="dark"?"☀":"◐";
  theme.setAttribute("aria-label",value==="dark"?"Switch to light theme":"Switch to dark theme");
 }
 try{localStorage.setItem("businessos-theme",value);}catch(_){}
};
let savedTheme="light";
try{savedTheme=localStorage.getItem("businessos-theme")||"light";}catch(_){}
applyTheme(savedTheme==="dark"?"dark":"light");
if(theme)theme.addEventListener("click",()=>applyTheme(root.classList.contains("dark-theme")?"light":"dark"));

const translations={
 hi:{
  announcement:"अपने व्यवसाय को चलाने का एक अधिक जुड़ा हुआ तरीका।",announcementLink:"BusinessOS देखें ↗",
  navPlatform:"प्लेटफ़ॉर्म",navSolutions:"समाधान",navIndustries:"उद्योग",navExperience:"एक्सपीरियंस",navPricing:"कीमत",navResources:"सहायता",
  talk:"बात करें ↗",eyebrow:"● एकीकृत बिज़नेस वर्कस्पेस",heroTitle:"आपके व्यवसाय का सारा काम।<br><span class='gradient'>एक स्पष्ट दिशा।</span>",
  heroLead:"ग्राहक, प्रोजेक्ट, वेबसाइट और रोज़मर्रा के काम को एक सुव्यवस्थित वर्कस्पेस में जोड़ें।",
  explore:"BusinessOS देखें ↗",discover:"और जानें ↓",heroNote:"व्यवसाय बनाने वाले लोगों के लिए।"
 },
 en:{
  announcement:"A more connected way to run your business.",announcementLink:"Explore BusinessOS ↗",
  navPlatform:"Platform",navSolutions:"Solutions",navIndustries:"Industries",navExperience:"Experience",navPricing:"Pricing",navResources:"Resources",
  talk:"Talk to us ↗",eyebrow:"● THE CONNECTED BUSINESS WORKSPACE",heroTitle:"All your business work.<br><span class='gradient'>One clear direction.</span>",
  heroLead:"Bring customers, projects, websites and everyday operations into one thoughtfully connected workspace.",
  explore:"Explore BusinessOS ↗",discover:"See what’s possible ↓",heroNote:"Designed for the people building businesses."
 }
};
const applyLanguage=lang=>{
 const dict=translations[lang]||translations.en;
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const key=el.getAttribute("data-i18n");
  if(dict[key])el.textContent=dict[key];
 });
 document.querySelectorAll("[data-i18n-html]").forEach(el=>{
  const key=el.getAttribute("data-i18n-html");
  if(dict[key])el.innerHTML=dict[key];
 });
 if(language){
  language.textContent=lang==="hi"?"English":"हिंदी";
  language.setAttribute("aria-label",lang==="hi"?"Switch language to English":"भाषा हिंदी में बदलें");
 }
 try{localStorage.setItem("businessos-language",lang);}catch(_){}
};
let savedLanguage="en";
try{savedLanguage=localStorage.getItem("businessos-language")||"en";}catch(_){}
applyLanguage(savedLanguage==="hi"?"hi":"en");
if(language)language.addEventListener("click",()=>applyLanguage(document.documentElement.lang==="hi"?"en":"hi"));

const items=document.querySelectorAll(".reveal");
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce||!("IntersectionObserver"in window)){items.forEach(x=>x.classList.add("visible"));}
else{
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
 }),{threshold:.12,rootMargin:"0px 0px -30px 0px"});
 items.forEach(x=>observer.observe(x));
}
})();