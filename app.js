(() => {
"use strict";
const root=document.documentElement;
const menu=document.getElementById("menu-toggle");
const nav=document.getElementById("mobile-nav");
const theme=document.getElementById("theme-toggle");
const language=document.getElementById("language-toggle");
const year=document.getElementById("year");
if(year)year.textContent=String(new Date().getFullYear());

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

const hi={
 "A more connected way to run your business.":"अपने व्यवसाय को चलाने का एक अधिक जुड़ा हुआ तरीका।",
 "Explore BusinessOS ↗":"BusinessOS देखें ↗","Platform":"प्लेटफ़ॉर्म","Solutions":"समाधान","Industries":"उद्योग",
 "Experience":"एक्सपीरियंस","Pricing":"कीमत","Resources":"संसाधन","Journal":"जर्नल","Help":"सहायता","Help Center":"सहायता केंद्र",
 "Talk to us ↗":"बात करें ↗","Sign in":"साइन इन","● THE CONNECTED BUSINESS WORKSPACE":"● एकीकृत बिज़नेस वर्कस्पेस",
 "All your business work.":"आपके व्यवसाय का सारा काम।","One clear direction.":"एक स्पष्ट दिशा।",
 "Bring customers, projects, websites and everyday operations into one thoughtfully connected workspace.":"ग्राहकों, प्रोजेक्ट, वेबसाइट और रोज़मर्रा के काम को एक सुव्यवस्थित वर्कस्पेस में जोड़ें।",
 "See what’s possible ↓":"और जानें ↓","Designed for the people building businesses.":"व्यवसाय बनाने वाले लोगों के लिए बनाया गया।",
 "ILLUSTRATIVE PREVIEW · NOT LIVE DATA":"केवल उदाहरण · लाइव डेटा नहीं","WORKSPACE OVERVIEW":"वर्कस्पेस का सारांश",
 "Your work, in focus.":"आपका काम, एक नज़र में।","A concept of how connected work may look.":"जुड़े हुए काम का एक उदाहरण।",
 "Projects in progress":"चल रहे प्रोजेक्ट","Live data not connected":"लाइव डेटा जुड़ा नहीं है",
 "Customer conversations":"ग्राहक बातचीत","Tasks completed":"पूरे हुए काम","Workspace capabilities":"वर्कस्पेस की क्षमताएँ",
 "Customer relationships":"ग्राहक संबंध","Planned module":"नियोजित मॉड्यूल","Project delivery":"प्रोजेक्ट डिलीवरी",
 "Team collaboration":"टीम सहयोग","One connected workspace":"एक जुड़ा हुआ वर्कस्पेस","Less switching. More clarity.":"कम ऐप बदलें। ज़्यादा स्पष्टता।",
 "ONE WORKSPACE, MANY POSSIBILITIES":"एक वर्कस्पेस, अनेक संभावनाएँ","Customers · Projects · Websites · Workflows · Insights":"ग्राहक · प्रोजेक्ट · वेबसाइट · वर्कफ़्लो · जानकारी",
 "A CONNECTED PLATFORM":"एक जुड़ा हुआ प्लेटफ़ॉर्म","Business is connected.":"व्यवसाय आपस में जुड़े होते हैं।","Your tools should be too.":"आपके टूल भी जुड़े होने चाहिए।",
 "BusinessOS is being built as a modular operating system for the people, projects and processes behind a growing business.":"BusinessOS को बढ़ते व्यवसाय के लोगों, प्रोजेक्ट और प्रक्रियाओं के लिए एक मॉड्यूलर ऑपरेटिंग सिस्टम के रूप में बनाया जा रहा है।",
 "01 / BUSINESS WORKSPACE":"01 / बिज़नेस वर्कस्पेस","A clearer view":"ज़्यादा स्पष्ट नज़रिया","of your business.":"आपके व्यवसाय का।",
 "Bring customer context, projects, tasks and operational activity into one organized experience.":"ग्राहक जानकारी, प्रोजेक्ट, काम और संचालन को एक व्यवस्थित अनुभव में जोड़ें।",
 "Workspace structure · concept":"वर्कस्पेस संरचना · उदाहरण","02 / AI WORKSPACE":"02 / AI वर्कस्पेस","Useful AI, close":"काम का AI, आपके","to the work.":"काम के करीब।",
 "Planned assistance for marketing, planning, customer support and business workflows.":"मार्केटिंग, योजना, ग्राहक सहायता और बिज़नेस वर्कफ़्लो के लिए प्रस्तावित सहायता।",
 "Explore planned AI capabilities ↗":"प्रस्तावित AI क्षमताएँ देखें ↗","03 / WEBSITE STUDIO":"03 / वेबसाइट स्टूडियो",
 "From first idea":"पहले विचार से","to web experience.":"वेब अनुभव तक।",
 "A planned workflow for requirements, design reviews, approvals and website delivery.":"ज़रूरतों, डिज़ाइन समीक्षा, मंज़ूरी और वेबसाइट डिलीवरी के लिए प्रस्तावित वर्कफ़्लो।",
 "BUILT AROUND REAL WORK":"वास्तविक काम के अनुसार बनाया गया","Every part of work":"काम के हर हिस्से","has a place.":"की अपनी जगह है।",
 "BusinessOS is planned as connected modules with clear roles, permissions and ownership.":"BusinessOS को स्पष्ट भूमिकाओं, अनुमतियों और ज़िम्मेदारियों वाले जुड़े मॉड्यूल के रूप में बनाया जा रहा है।",
 "Enquiries, leads, customer records, pipeline and follow-ups.":"पूछताछ, लीड, ग्राहक रिकॉर्ड, बिक्री प्रक्रिया और फॉलो-अप।",
 "Projects and delivery":"प्रोजेक्ट और डिलीवरी","Milestones, tasks, files, reviews, approvals and handover.":"माइलस्टोन, काम, फ़ाइलें, समीक्षा, मंज़ूरी और हैंडओवर।",
 "Team workspace":"टीम वर्कस्पेस","Assigned work for sales, delivery, design, support and finance roles.":"सेल्स, डिलीवरी, डिज़ाइन, सहायता और वित्त टीम के लिए काम।",
 "AI business tools":"AI बिज़नेस टूल","Business Assistant, Marketing Studio, Caption Generator and Website Studio assistance.":"बिज़नेस असिस्टेंट, मार्केटिंग स्टूडियो, कैप्शन जनरेटर और वेबसाइट स्टूडियो सहायता।",
 "Growth and sales":"ग्रोथ और बिक्री","Campaign planning, sales intelligence, customer guidance and insights.":"अभियान योजना, बिक्री जानकारी, ग्राहक मार्गदर्शन और विश्लेषण।",
 "Operations and finance":"संचालन और वित्त","Orders, quotations, invoices, expenses, subscriptions and support.":"ऑर्डर, कोटेशन, इनवॉइस, खर्च, सब्सक्रिप्शन और सहायता।",
 "PLANNED · NOT LIVE":"नियोजित · अभी लाइव नहीं","DESIGNED TO ADAPT":"ज़रूरत के अनुसार ढलने वाला",
 "Different industries.":"अलग-अलग उद्योग।","One flexible foundation.":"एक लचीला आधार।",
 "Industry workflows and templates will be added only when their scope and behavior are implemented and reviewed.":"उद्योग के वर्कफ़्लो और टेम्पलेट तभी जोड़े जाएँगे जब उनका दायरा और व्यवहार लागू करके जाँच लिया जाएगा।",
 "Professional services":"प्रोफेशनल सेवाएँ","Enquiries, proposals, delivery and client approvals.":"पूछताछ, प्रस्ताव, डिलीवरी और ग्राहक की मंज़ूरी।",
 "PLANNED EXPERIENCE":"प्रस्तावित अनुभव","Creative businesses":"क्रिएटिव व्यवसाय","Portfolio, project collaboration and design reviews.":"पोर्टफोलियो, प्रोजेक्ट सहयोग और डिज़ाइन समीक्षा।",
 "Retail and commerce":"रिटेल और कॉमर्स","Product catalogues, orders and customer support.":"प्रोडक्ट कैटलॉग, ऑर्डर और ग्राहक सहायता।",
 "Education and training":"शिक्षा और प्रशिक्षण","Academy content, cohorts and learner progress.":"अकादमी सामग्री, बैच और सीखने की प्रगति।",
 "BUSINESSOS EXPERIENCE CENTER":"BUSINESSOS एक्सपीरियंस सेंटर","Explore the possibilities.":"संभावनाएँ देखें।","Find your direction.":"अपनी दिशा चुनें।",
 "A planned library of industry experiences, design systems, reusable components and interactive demonstrations.":"उद्योग अनुभव, डिज़ाइन सिस्टम, दोबारा उपयोग होने वाले कंपोनेंट और इंटरैक्टिव उदाहरणों की प्रस्तावित लाइब्रेरी।",
 "Industry-specific website concepts":"उद्योग के अनुसार वेबसाइट कॉन्सेप्ट","Visual styles, typography and color exploration":"विज़ुअल स्टाइल, टाइपोग्राफी और रंगों की खोज",
 "Responsive previews and accessibility checks":"रेस्पॉन्सिव प्रीव्यू और एक्सेसिबिलिटी जाँच",
 "Guided requirements and package comparison":"ज़रूरतों और पैकेज की तुलना में मार्गदर्शन",
 "Live customization and demo engine are not available yet.":"लाइव कस्टमाइज़ेशन और डेमो इंजन अभी उपलब्ध नहीं हैं।",
 "CONCEPT COLLECTION · NOT CUSTOMER WORK":"कॉन्सेप्ट संग्रह · ग्राहक का काम नहीं",
 "01 / CREATIVE":"01 / क्रिएटिव","Make space":"जगह बनाएँ","for ideas.":"विचारों के लिए।",
 "02 / COMMERCE":"02 / कॉमर्स","Objects with":"उपयोगी","purpose.":"चीज़ें।",
 "03 / SERVICES":"03 / सेवाएँ","Built around":"लोगों के लिए","people.":"बना।",
 "04 / LEARNING":"04 / सीखना","A place to":"आगे बढ़ने","grow.":"की जगह।",
 "PORTFOLIO":"पोर्टफोलियो","Honest progress.":"ईमानदार प्रगति।","No invented case studies.":"बनावटी केस स्टडी नहीं।",
 "There are no verified customer projects published yet. This section will show approved work with clear project scope and outcomes.":"अभी कोई सत्यापित ग्राहक प्रोजेक्ट प्रकाशित नहीं है। यहाँ मंज़ूर किए गए काम का दायरा और परिणाम दिखाए जाएँगे।",
 "Customer portfolio is not published yet.":"ग्राहक पोर्टफोलियो अभी प्रकाशित नहीं है।",
 "Concept artwork on this page is illustrative and is not presented as completed client work.":"इस पेज की कलाकृति केवल उदाहरण है, इसे पूरा किया गया ग्राहक कार्य नहीं बताया जा रहा।",
 "ABOUT BUSINESSOS":"BUSINESSOS के बारे में","Powerful when you need it.":"ज़रूरत पर शक्तिशाली।","Clear when you don’t.":"बाकी समय सरल।",
 "BusinessOS is an India-first product initiative to connect business operations through modular software, transparent workflows and thoughtful design.":"BusinessOS भारत से शुरू की गई एक उत्पाद पहल है, जिसका उद्देश्य मॉड्यूलर सॉफ़्टवेयर, पारदर्शी वर्कफ़्लो और सोच-समझकर किए गए डिज़ाइन से व्यवसाय संचालन को जोड़ना है।",
 "Mobile-first by default":"शुरुआत से मोबाइल-फर्स्ट","Security and permissions from the foundation":"शुरुआत से सुरक्षा और अनुमतियाँ",
 "Useful integrations, not lock-in":"काम के इंटीग्रेशन, किसी एक सेवा पर निर्भरता नहीं",
 "Clear status; no fake feature claims":"स्पष्ट स्थिति; फीचर के झूठे दावे नहीं",
 "PRICING & PLANS":"कीमत और प्लान","Start with clarity.":"स्पष्टता से शुरुआत।","Grow with confidence.":"विश्वास के साथ आगे बढ़ें।",
 "BusinessOS subscription plans, limits and billing are not active. Pricing will be published only after the included features and support commitments are verified.":"BusinessOS के सब्सक्रिप्शन प्लान, सीमाएँ और बिलिंग सक्रिय नहीं हैं। शामिल सुविधाओं और सहायता की पुष्टि के बाद ही कीमत प्रकाशित होगी।",
 "◇　BusinessOS plans are being designed.":"◇　BusinessOS के प्लान तैयार किए जा रहे हैं।",
 "No checkout, subscription or payment collection is active on this website.":"इस वेबसाइट पर चेकआउट, सब्सक्रिप्शन या भुगतान संग्रह सक्रिय नहीं है।",
 "Follow development ↗":"विकास की जानकारी पाएँ ↗",
 "RESOURCES & HELP":"संसाधन और सहायता","Questions,":"सवाल,","answered.":"जवाब सहित।",
 "Explore product guidance, practical engineering notes and answers about current availability.":"प्रोडक्ट गाइड, इंजीनियरिंग लेख और वर्तमान उपलब्धता से जुड़े जवाब देखें।",
 "Open Help Center ↗":"सहायता केंद्र खोलें ↗","Read the BusinessOS Journal ↗":"BusinessOS जर्नल पढ़ें ↗",
 "What is BusinessOS?":"BusinessOS क्या है?","An India-first project to build a connected business workspace for customers, projects, websites and operations.":"ग्राहकों, प्रोजेक्ट, वेबसाइट और संचालन को जोड़ने वाला बिज़नेस वर्कस्पेस बनाने की भारत-केंद्रित पहल।",
 "Is this the complete live platform?":"क्या यह पूरा लाइव प्लेटफ़ॉर्म है?","No. This is the public website foundation. Admin, CRM, customer portals, AI, billing and other modules are still being built.":"नहीं। यह सार्वजनिक वेबसाइट का आधार है। एडमिन, CRM, ग्राहक पोर्टल, AI, बिलिंग और अन्य मॉड्यूल अभी बनाए जा रहे हैं।",
 "Will it work on phones?":"क्या यह फ़ोन पर चलेगा?","The product is being designed mobile-first, with responsive Android, iPhone, tablet and desktop layouts.":"इसे मोबाइल-फर्स्ट बनाया जा रहा है, ताकि Android, iPhone, टैबलेट और डेस्कटॉप पर सही चले।",
 "Are AI tools and integrations live?":"क्या AI टूल और इंटीग्रेशन लाइव हैं?","No. Providers, backend services, access controls and tests must be configured before these capabilities can be called live.":"नहीं। इन्हें लाइव कहने से पहले प्रोवाइडर, बैकएंड सेवाएँ, एक्सेस कंट्रोल और टेस्ट पूरे होने चाहिए।",
 "Can I create an account or make a payment?":"क्या मैं अकाउंट बना सकता हूँ या भुगतान कर सकता हूँ?","Registration, login, checkout and payment processing are not active on this website.":"इस वेबसाइट पर रजिस्ट्रेशन, लॉगिन, चेकआउट और भुगतान प्रक्रिया सक्रिय नहीं है।",
 "Where can I follow development or report an issue?":"मैं विकास की जानकारी कहाँ देखूँ या समस्या कहाँ बताऊँ?","Use the public GitHub repository to review progress and report a technical issue.":"प्रगति देखने और तकनीकी समस्या बताने के लिए सार्वजनिक GitHub रिपॉज़िटरी का उपयोग करें।",
 "Privacy, terms and service policies":"प्राइवेसी, शर्तें और सेवा नीतियाँ",
 "Draft documents are available for review. They are not final legal commitments and must be reviewed before account registration, customer data collection or paid services are enabled.":"दस्तावेज़ समीक्षा के लिए ड्राफ्ट रूप में हैं। ये अंतिम कानूनी शर्तें नहीं हैं। अकाउंट, ग्राहक डेटा या भुगतान शुरू करने से पहले इनकी कानूनी समीक्षा आवश्यक है।",
 "DRAFT · REVIEW REQUIRED":"ड्राफ्ट · समीक्षा ज़रूरी","Privacy draft":"प्राइवेसी ड्राफ्ट","Terms draft":"शर्तों का ड्राफ्ट","Service policy":"सेवा नीति","Refund policy":"रिफंड नीति","Data lifecycle":"डेटा जीवनचक्र",
 "FOLLOW THE BUILD":"निर्माण की प्रगति देखें","Build a clearer way":"काम का बेहतर","to work.":"तरीका बनाएँ।",
 "Submit a project enquiry or website feedback through the public GitHub forms. Submissions are publicly visible; never include private or sensitive information.":"प्रोजेक्ट पूछताछ या वेबसाइट सुझाव सार्वजनिक GitHub फ़ॉर्म से भेजें। सबमिशन सार्वजनिक दिखेंगे; निजी या संवेदनशील जानकारी न लिखें।",
 "Project enquiry ↗":"प्रोजेक्ट पूछताछ ↗","Report website issue":"वेबसाइट समस्या बताएँ",
 "PRODUCT":"प्रोडक्ट","COMPANY":"कंपनी","PROJECT":"प्रोजेक्ट","About":"परिचय","Portfolio status":"पोर्टफोलियो स्थिति",
 "Policies":"नीतियाँ","GitHub repository":"GitHub रिपॉज़िटरी","Pricing status":"कीमत की स्थिति","Contact":"संपर्क",
 "Built with clarity. Designed for growth.":"स्पष्टता के साथ निर्मित। विकास के लिए डिज़ाइन।",
 "Skip to content":"मुख्य सामग्री पर जाएँ","Open navigation":"मेन्यू खोलें","Close navigation":"मेन्यू बंद करें",

 "Business is connected.":"व्यवसाय आपस में जुड़े होते हैं।","Your tools should be too.":"आपके टूल भी जुड़े होने चाहिए।",
 "A clearer view":"ज़्यादा स्पष्ट नज़रिया","of your business.":"आपके व्यवसाय का।","Useful AI, close":"काम का AI, आपके","to the work.":"काम के करीब।","to web experience.":"वेब अनुभव तक।",
 "Every part of work":"काम के हर हिस्से","has a place.":"की अपनी जगह है।",
 "Milestones, tasks, files, reviews, approvals and handover.":"माइलस्टोन, काम, फ़ाइलें, समीक्षा, मंज़ूरी और हैंडओवर।",
 "Assigned work for sales, delivery, design, support and finance roles.":"सेल्स, डिलीवरी, डिज़ाइन, सहायता और वित्त टीम के लिए काम।",
 "Business Assistant, Marketing Studio, Caption Generator and Website Studio assistance.":"बिज़नेस असिस्टेंट, मार्केटिंग स्टूडियो, कैप्शन जनरेटर और वेबसाइट स्टूडियो सहायता।",
 "Campaign planning, sales intelligence, customer guidance and insights.":"अभियान योजना, बिक्री जानकारी, ग्राहक मार्गदर्शन और विश्लेषण।",
 "Orders, quotations, invoices, expenses, subscriptions and support.":"ऑर्डर, कोटेशन, इनवॉइस, खर्च, सब्सक्रिप्शन और सहायता।",
 "One flexible foundation.":"एक लचीला आधार।","Enquiries, proposals, delivery and client approvals.":"पूछताछ, प्रस्ताव, डिलीवरी और ग्राहक की मंज़ूरी।",
 "Creative businesses":"क्रिएटिव व्यवसाय","Portfolio, project collaboration and design reviews.":"पोर्टफोलियो, प्रोजेक्ट सहयोग और डिज़ाइन समीक्षा।",
 "Product catalogues, orders and customer support.":"प्रोडक्ट कैटलॉग, ऑर्डर और ग्राहक सहायता।",
 "Academy content, cohorts and learner progress.":"अकादमी सामग्री, बैच और सीखने की प्रगति।",
 "Explore the possibilities.":"संभावनाएँ देखें।","Find your direction.":"अपनी दिशा चुनें।",
 "Visual styles, typography and color exploration":"विज़ुअल स्टाइल, टाइपोग्राफी और रंगों की खोज",
 "Make space":"जगह बनाएँ","for ideas.":"विचारों के लिए।","Objects with":"उपयोगी","purpose.":"चीज़ें।",
 "Built around":"लोगों के लिए","people.":"बना।","A place to":"आगे बढ़ने","grow.":"की जगह।",
 "Honest progress.":"ईमानदार प्रगति।","No invented case studies.":"बनावटी केस स्टडी नहीं।",
 "Powerful when you need it.":"ज़रूरत पर शक्तिशाली।","Clear when you don’t.":"बाकी समय सरल।",
 "Security and permissions from the foundation":"शुरुआत से सुरक्षा और अनुमतियाँ",
 "Start with clarity.":"स्पष्टता से शुरुआत।","Grow with confidence.":"विश्वास के साथ आगे बढ़ें।",
 "Questions,":"सवाल,","answered.":"जवाब सहित।",
 "An India-first project to build a connected business workspace for customers, projects, websites and operations.":"ग्राहकों, प्रोजेक्ट, वेबसाइट और संचालन को जोड़ने वाला बिज़नेस वर्कस्पेस बनाने की भारत-केंद्रित पहल।",
 "No. This is the public website foundation. Admin, CRM, customer portals, AI, billing and other modules are still being built.":"नहीं। यह सार्वजनिक वेबसाइट का आधार है। एडमिन, CRM, ग्राहक पोर्टल, AI, बिलिंग और अन्य मॉड्यूल अभी बनाए जा रहे हैं।",
 "The product is being designed mobile-first, with responsive Android, iPhone, tablet and desktop layouts.":"इसे मोबाइल-फर्स्ट बनाया जा रहा है, ताकि Android, iPhone, टैबलेट और डेस्कटॉप पर सही चले।",
 "No. Providers, backend services, access controls and tests must be configured before these capabilities can be called live.":"नहीं। इन्हें लाइव कहने से पहले प्रोवाइडर, बैकएंड सेवाएँ, एक्सेस कंट्रोल और टेस्ट पूरे होने चाहिए।",
 "Registration, login, checkout and payment processing are not active on this website.":"इस वेबसाइट पर रजिस्ट्रेशन, लॉगिन, चेकआउट और भुगतान प्रक्रिया सक्रिय नहीं है।",
 "Use the public GitHub repository to review progress and report a technical issue.":"प्रगति देखने और तकनीकी समस्या बताने के लिए सार्वजनिक GitHub रिपॉज़िटरी का उपयोग करें।",
 "Privacy draft":"प्राइवेसी ड्राफ्ट","Terms draft":"शर्तों का ड्राफ्ट","Service policy":"सेवा नीति","Refund policy":"रिफंड नीति","Data lifecycle":"डेटा जीवनचक्र",
 "Build a clearer way":"काम का बेहतर","to work.":"तरीका बनाएँ।","Report website issue":"वेबसाइट समस्या बताएँ",
 "A connected workspace for the work behind your business.":"आपके व्यवसाय के काम के लिए एक जुड़ा हुआ वर्कस्पेस।",
 "Experience Center":"एक्सपीरियंस सेंटर","Portfolio status":"पोर्टफोलियो स्थिति","Pricing status":"कीमत की स्थिति",
 "Home":"होम","About":"परिचय","Contact":"संपर्क","GitHub repository":"GitHub रिपॉज़िटरी"

};
const translateTextNodes=(lang)=>{
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  const raw=node.nodeValue;
  const trimmed=raw.trim();
  if(!trimmed)continue;
  if(lang==="hi"&&Object.prototype.hasOwnProperty.call(hi,trimmed)){
   node.nodeValue=raw.replace(trimmed,hi[trimmed]);
  }else if(lang==="en"&&node.__businessosOriginal){
   node.nodeValue=node.__businessosOriginal;
  }
 }
};
const applyLanguage=lang=>{
 document.documentElement.lang=lang;
 if(!document.body.dataset.originalTextSaved){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;while((node=walker.nextNode()))node.__businessosOriginal=node.nodeValue;
  document.body.dataset.originalTextSaved="true";
 }
 translateTextNodes(lang);
 document.title=lang==="hi"?"BusinessOS — आपका व्यवसाय, एक साथ":"BusinessOS — Your business, connected";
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