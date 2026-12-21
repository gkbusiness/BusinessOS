(() => {
"use strict";
const hi={
"LEGAL DOCUMENT · DRAFT":"कानूनी दस्तावेज़ · ड्राफ्ट","SERVICE DOCUMENT · DRAFT":"सेवा दस्तावेज़ · ड्राफ्ट","DATA DOCUMENT · DRAFT":"डेटा दस्तावेज़ · ड्राफ्ट",
"Privacy Policy":"प्राइवेसी नीति","Terms of Service":"सेवा की शर्तें","Service & Delivery Policy":"सेवा और डिलीवरी नीति",
"Cancellation & Refund Policy":"रद्दीकरण और रिफंड नीति","Data Lifecycle Policy":"डेटा जीवनचक्र नीति",
"Draft for product planning only — not a published legal commitment. BusinessOS must obtain qualified legal review and fill in its legal entity, contact, processing locations and retention schedules before collecting personal data or enabling accounts.":"यह केवल उत्पाद योजना का ड्राफ्ट है, प्रकाशित कानूनी प्रतिबद्धता नहीं। व्यक्तिगत डेटा लेने या अकाउंट चालू करने से पहले BusinessOS को योग्य कानूनी समीक्षा करानी होगी और कानूनी इकाई, संपर्क, डेटा प्रोसेसिंग स्थान तथा डेटा रखने की अवधि की जानकारी जोड़नी होगी।",
"Draft for planning only. Not legally approved and not currently binding. The final document must identify the contracting legal entity, jurisdiction, service scope, support commitments and dispute process before commercial launch.":"यह केवल योजना का ड्राफ्ट है। इसे कानूनी मंज़ूरी नहीं मिली है और यह बाध्यकारी नहीं है। व्यावसायिक शुरुआत से पहले अंतिम दस्तावेज़ में कानूनी इकाई, अधिकार क्षेत्र, सेवा का दायरा, सहायता की प्रतिबद्धताएँ और विवाद प्रक्रिया बतानी होगी।",
"Draft only. Final scope, deliverables, timelines and support terms must be approved for each service before orders are accepted.":"केवल ड्राफ्ट। ऑर्डर स्वीकार करने से पहले हर सेवा का दायरा, डिलीवरी, समय-सीमा और सहायता शर्तें मंज़ूर करनी होंगी।",
"Draft only — no payments are currently accepted. Do not treat this as an active refund promise. Final terms must be reviewed under applicable Indian consumer and e-commerce law before checkout is enabled.":"केवल ड्राफ्ट — अभी कोई भुगतान स्वीकार नहीं किया जाता। इसे सक्रिय रिफंड वादा न मानें। चेकआउट शुरू करने से पहले अंतिम शर्तों की लागू भारतीय उपभोक्ता और ई-कॉमर्स कानून के अनुसार समीक्षा आवश्यक है।",
"Draft for implementation planning. Actual retention and deletion behavior is not yet deployed. Publish only after legal review and verified system controls.":"कार्यान्वयन योजना का ड्राफ्ट। डेटा रखने और हटाने की वास्तविक व्यवस्था अभी लागू नहीं है। कानूनी समीक्षा और सिस्टम नियंत्रण की पुष्टि के बाद ही प्रकाशित करें।",
"Last updated:":"अंतिम अपडेट:","1. Current website status":"1. वेबसाइट की वर्तमान स्थिति","2. Data we may process in future":"2. भविष्य में प्रोसेस किया जा सकने वाला डेटा",
"3. Purpose and legal basis":"3. उद्देश्य और कानूनी आधार","4. Sharing and processors":"4. डेटा साझा करना और प्रोसेसर",
"5. Retention, access and deletion":"5. डेटा रखना, एक्सेस और हटाना","6. Security":"6. सुरक्षा","7. Children":"7. बच्चे","8. Contact and complaints":"8. संपर्क और शिकायतें","9. Changes":"9. बदलाव",
"1. Current availability":"1. वर्तमान उपलब्धता","2. Future account responsibilities":"2. भविष्य के अकाउंट की ज़िम्मेदारियाँ","3. Acceptable use":"3. स्वीकार्य उपयोग",
"4. Customer content and permissions":"4. ग्राहक सामग्री और अनुमतियाँ","5. Availability and changes":"5. उपलब्धता और बदलाव","6. Fees, taxes and cancellation":"6. शुल्क, टैक्स और रद्दीकरण",
"7. Liability and disputes":"7. दायित्व और विवाद","8. Contact":"8. संपर्क","1. Scope confirmation":"1. कार्य का दायरा तय करना",
"2. Customer assets":"2. ग्राहक की सामग्री","3. Review and approval":"3. समीक्षा और मंज़ूरी","4. Delivery and handover":"4. डिलीवरी और हैंडओवर","5. Support":"5. सहायता",
"1. Current status":"1. वर्तमान स्थिति","2. Before payment launch":"2. भुगतान शुरू करने से पहले","3. Future refund handling":"3. भविष्य में रिफंड प्रक्रिया",
"1. Data minimization":"1. न्यूनतम डेटा संग्रह","2. Access and correction":"2. डेटा एक्सेस और सुधार","3. Deletion":"3. डेटा हटाना","4. Retention schedule":"4. डेटा रखने की अवधि","5. Audit and security records":"5. ऑडिट और सुरक्षा रिकॉर्ड","6. Incident handling":"6. घटना प्रबंधन",
"This repository currently hosts a public product information website. It does not provide BusinessOS account registration, customer portals, checkout or a production enquiry database. Do not submit confidential or sensitive personal information through public GitHub issue forms linked from this website.":"इस रिपॉज़िटरी पर अभी सार्वजनिक उत्पाद जानकारी वाली वेबसाइट है। यहाँ BusinessOS अकाउंट रजिस्ट्रेशन, ग्राहक पोर्टल, चेकआउट या उत्पादन पूछताछ डेटाबेस उपलब्ध नहीं है। वेबसाइट से जुड़े सार्वजनिक GitHub इश्यू फ़ॉर्म में गोपनीय या संवेदनशील व्यक्तिगत जानकारी न भेजें।",
"If and when the product is activated, the service may process account identifiers, business contact details, workspace records, project content, support requests, uploaded files, security events and billing references. The exact categories, purposes and lawful bases must be documented before collection begins.":"उत्पाद सक्रिय होने पर सेवा अकाउंट पहचान, व्यवसाय संपर्क, वर्कस्पेस रिकॉर्ड, प्रोजेक्ट सामग्री, सहायता अनुरोध, अपलोड फ़ाइलें, सुरक्षा घटनाएँ और बिलिंग संदर्भ प्रोसेस कर सकती है। डेटा संग्रह से पहले श्रेणियाँ, उद्देश्य और कानूनी आधार लिखित होने चाहिए।",
"Future processing must be limited to providing requested services, account security, support, legal compliance and clearly described optional features. Consent must be obtained where required and must be withdrawable.":"भविष्य में डेटा प्रोसेसिंग केवल माँगी गई सेवा, अकाउंट सुरक्षा, सहायता, कानूनी अनुपालन और स्पष्ट रूप से बताई गई वैकल्पिक सुविधाओं तक सीमित होनी चाहिए। जहाँ ज़रूरी हो सहमति लें और उसे वापस लेने का विकल्प दें।",
"Third-party hosting, database, email, analytics, AI, storage and payment providers must be disclosed before use. No provider is represented as currently connected merely because it is listed in the architecture.":"थर्ड-पार्टी होस्टिंग, डेटाबेस, ईमेल, एनालिटिक्स, AI, स्टोरेज और भुगतान प्रोवाइडर का उपयोग से पहले खुलासा करना होगा। आर्किटेक्चर में नाम होने का अर्थ यह नहीं कि कोई प्रोवाइडर अभी जुड़ा हुआ है।",
"Retention periods, access/export methods, deletion timelines, backup expiry and legal holds must be specified and implemented before production onboarding.":"उत्पादन में ग्राहक जोड़ने से पहले डेटा रखने की अवधि, एक्सेस/एक्सपोर्ट तरीके, हटाने की समय-सीमा, बैकअप समाप्ति और कानूनी रोक की व्यवस्था तय और लागू होनी चाहिए।",
"Planned safeguards include least-privilege access, tenant isolation, encryption in transit, secure secret handling, audit records, backups and incident response. This draft is not a certification or guarantee that these controls are already live.":"प्रस्तावित सुरक्षा उपायों में न्यूनतम आवश्यक एक्सेस, टेनेंट अलगाव, ट्रांज़िट एन्क्रिप्शन, सीक्रेट सुरक्षा, ऑडिट रिकॉर्ड, बैकअप और घटना प्रतिक्रिया शामिल हैं। यह ड्राफ्ट इन नियंत्रणों के लागू होने का प्रमाण या गारंटी नहीं है।",
"BusinessOS is intended for business use. The final service eligibility and safeguards for minors must be reviewed and stated before account registration.":"BusinessOS व्यवसाय उपयोग के लिए बनाया जा रहा है। अकाउंट रजिस्ट्रेशन से पहले आयु पात्रता और नाबालिगों के सुरक्षा उपायों की समीक्षा और घोषणा आवश्यक है।",
"A verified privacy contact and grievance process must be added by the product owner before this policy is published.":"इस नीति को प्रकाशित करने से पहले उत्पाद स्वामी को सत्यापित प्राइवेसी संपर्क और शिकायत प्रक्रिया जोड़नी होगी।",
"Any final policy must state how material changes are communicated and when they take effect.":"अंतिम नीति में महत्वपूर्ण बदलावों की सूचना देने का तरीका और लागू होने की तारीख बतानी होगी।",
"The public BusinessOS website describes a product under development. It does not currently offer production accounts, paid subscriptions, payment processing or service-level commitments.":"सार्वजनिक BusinessOS वेबसाइट विकासाधीन उत्पाद का परिचय देती है। अभी यहाँ उत्पादन अकाउंट, सशुल्क सब्सक्रिप्शन, भुगतान प्रक्रिया या सेवा स्तर की प्रतिबद्धताएँ उपलब्ध नहीं हैं।",
"When accounts are launched, users will be responsible for accurate account information, protecting their credentials, using authorized workspaces and promptly reporting suspected account compromise.":"अकाउंट शुरू होने पर उपयोगकर्ताओं को सही जानकारी देना, लॉगिन विवरण सुरक्षित रखना, अधिकृत वर्कस्पेस का उपयोग करना और संदिग्ध अकाउंट समस्या की तुरंत रिपोर्ट करना होगा।",
"The final service will prohibit unlawful use, unauthorized access, abusive messaging, malicious uploads, infringement, security testing without permission and attempts to bypass role or tenant restrictions.":"अंतिम सेवा में गैरकानूनी उपयोग, अनधिकृत एक्सेस, अपमानजनक संदेश, हानिकारक अपलोड, अधिकार उल्लंघन, बिना अनुमति सुरक्षा परीक्षण और भूमिका या टेनेंट प्रतिबंधों को बायपास करना प्रतिबंधित होगा।",
"Customers must retain the rights needed to provide content and grant only the limited permissions necessary to deliver the services they request. Ownership, licensing, third-party assets and handover terms must be documented in the final agreement.":"ग्राहकों के पास दी गई सामग्री के आवश्यक अधिकार होने चाहिए और केवल माँगी गई सेवा देने जितनी सीमित अनुमति देनी चाहिए। स्वामित्व, लाइसेंस, थर्ड-पार्टी सामग्री और हैंडओवर शर्तें अंतिम समझौते में लिखी जाएँगी।",
"Features may be marked Planned, Designed, In Development, Functional, Tested, Approved, Released or Deprecated. Planned capabilities are not promised services. The final agreement must define uptime, maintenance, support and change notice commitments.":"फीचर की स्थिति Planned, Designed, In Development, Functional, Tested, Approved, Released या Deprecated हो सकती है। प्रस्तावित क्षमता उपलब्ध सेवा का वादा नहीं है। अंतिम समझौते में अपटाइम, मेंटेनेंस, सहायता और बदलाव की सूचना तय होगी।",
"No checkout or subscription is active on this website. Final commercial terms must disclose prices, taxes, billing periods, cancellation rules, refunds and any third-party charges before payment.":"इस वेबसाइट पर चेकआउट या सब्सक्रिप्शन सक्रिय नहीं है। भुगतान से पहले कीमत, टैक्स, बिलिंग अवधि, रद्दीकरण, रिफंड और थर्ड-पार्टी शुल्क स्पष्ट बताने होंगे।",
"Liability limits, warranties, indemnities, governing law and dispute resolution require qualified legal review and cannot be finalized by this placeholder.":"दायित्व सीमा, वारंटी, क्षतिपूर्ति, लागू कानून और विवाद समाधान के लिए योग्य कानूनी समीक्षा ज़रूरी है; यह ड्राफ्ट इन्हें अंतिम रूप नहीं देता।",
"A verified legal contact and notice address must be added before publication.":"प्रकाशन से पहले सत्यापित कानूनी संपर्क और नोटिस पता जोड़ना होगा।",
"Each future proposal should state deliverables, exclusions, dependencies, milestones, acceptance criteria, customer responsibilities and change-request handling.":"हर भविष्य के प्रस्ताव में डिलीवरी, अपवाद, निर्भरताएँ, माइलस्टोन, स्वीकृति मानदंड, ग्राहक की ज़िम्मेदारियाँ और बदलाव अनुरोध की प्रक्रिया होनी चाहिए।",
"Customers should provide only assets they are authorized to use. Access should be shared through secure, least-privilege methods. BusinessOS should never request registrar passwords in ordinary messages.":"ग्राहक केवल वही सामग्री दें जिसके उपयोग का अधिकार उनके पास हो। एक्सेस सुरक्षित और न्यूनतम अनुमति के साथ साझा हो। BusinessOS को सामान्य संदेशों में कभी डोमेन रजिस्ट्रार का पासवर्ड नहीं माँगना चाहिए।",
"Design and content reviews should record version, reviewer, feedback, revision allowance and final approval. No approval should be inferred from silence unless the signed proposal expressly says so.":"डिज़ाइन और सामग्री समीक्षा में वर्ज़न, समीक्षक, सुझाव, संशोधन सीमा और अंतिम मंज़ूरी दर्ज होनी चाहिए। चुप्पी को मंज़ूरी न मानें, जब तक हस्ताक्षरित प्रस्ताव में स्पष्ट न हो।",
"Handover should list deliverables, ownership/licence terms, hosting and domain responsibility, backup/export details, known limitations and outstanding payments.":"हैंडओवर में डिलीवरी, स्वामित्व/लाइसेंस शर्तें, होस्टिंग और डोमेन की ज़िम्मेदारी, बैकअप/एक्सपोर्ट विवरण, ज्ञात सीमाएँ और बाकी भुगतान दर्ज हों।",
"Support hours, response targets, channels, maintenance and exclusions are not yet published. They must be agreed before service activation.":"सहायता समय, जवाब देने के लक्ष्य, चैनल, मेंटेनेंस और अपवाद अभी प्रकाशित नहीं हैं। सेवा शुरू होने से पहले इन पर सहमति ज़रूरी है।",
"BusinessOS does not currently collect payments or operate subscriptions through this website.":"BusinessOS इस वेबसाइट के माध्यम से अभी भुगतान नहीं लेता और न ही सब्सक्रिप्शन चलाता है।",
"Every paid offering must clearly disclose the seller identity, total price and taxes, scope, delivery timeline, cancellation window, refund eligibility, exclusions, dispute channel and expected processing time.":"हर सशुल्क सेवा में विक्रेता की पहचान, कुल कीमत और टैक्स, दायरा, डिलीवरी समय, रद्दीकरण अवधि, रिफंड पात्रता, अपवाद, विवाद चैनल और प्रक्रिया समय स्पष्ट होना चाहिए।",
"Any refund decision must be based on the published final policy and applicable law. Payment-provider fees, partially completed work, third-party costs and customer-specific exceptions must be explained before purchase, not invented after a dispute.":"रिफंड का निर्णय प्रकाशित अंतिम नीति और लागू कानून के आधार पर होना चाहिए। भुगतान प्रोवाइडर शुल्क, आंशिक काम, थर्ड-पार्टी लागत और ग्राहक-विशिष्ट अपवाद खरीद से पहले बताए जाएँ, विवाद के बाद न गढ़े जाएँ।",
"A verified billing support contact must be published before any payment is collected.":"भुगतान लेने से पहले सत्यापित बिलिंग सहायता संपर्क प्रकाशित करना होगा।",
"Collect only information needed for a documented purpose. Do not request passwords, payment card details in free text or unnecessary sensitive personal data.":"केवल वही जानकारी लें जिसका स्पष्ट उद्देश्य हो। पासवर्ड, खुले टेक्स्ट में कार्ड विवरण या अनावश्यक संवेदनशील व्यक्तिगत डेटा न माँगें।",
"The future product should provide a verified process for account holders to request access to, correct and export eligible workspace data.":"भविष्य के उत्पाद में अकाउंट धारकों के लिए योग्य वर्कस्पेस डेटा देखने, सुधारने और एक्सपोर्ट करने की सत्यापित प्रक्रिया होनी चाहिए।",
"Deletion workflows must define what is deleted, what is retained for legal reasons, how backups expire, how subprocessors are notified and how completion is confirmed.":"डेटा हटाने की प्रक्रिया में स्पष्ट हो कि क्या हटेगा, कानूनी कारण से क्या रखा जाएगा, बैकअप कब समाप्त होंगे, सब-प्रोसेसर को कैसे सूचित करेंगे और पूरा होने की पुष्टि कैसे होगी।",
"Retention periods must be specified by data category and purpose before production collection. No arbitrary retention period is promised in this draft.":"उत्पादन डेटा संग्रह से पहले हर डेटा श्रेणी और उद्देश्य के लिए रखने की अवधि तय होनी चाहिए। इस ड्राफ्ट में कोई मनमानी अवधि का वादा नहीं है।",
"Security and audit records should avoid secrets and unnecessary content, have defined access restrictions and be retained only as long as justified.":"सुरक्षा और ऑडिट रिकॉर्ड में सीक्रेट या गैरज़रूरी सामग्री न हो, एक्सेस सीमित हो और रिकॉर्ड केवल उचित अवधि तक रखे जाएँ।",
"A documented incident response process must define triage, containment, evidence preservation, notification duties and post-incident review.":"लिखित घटना प्रतिक्रिया प्रक्रिया में प्राथमिकता तय करना, रोकथाम, सबूत सुरक्षित रखना, सूचना देने की ज़िम्मेदारी और घटना के बाद समीक्षा शामिल होनी चाहिए।",
"← Back to BusinessOS":"← BusinessOS पर वापस जाएँ","BusinessOS · Privacy document draft":"BusinessOS · प्राइवेसी दस्तावेज़ ड्राफ्ट",
"BusinessOS · Terms document draft":"BusinessOS · शर्तों का दस्तावेज़ ड्राफ्ट","BusinessOS · Service policy draft":"BusinessOS · सेवा नीति ड्राफ्ट",
"BusinessOS · Refund policy draft":"BusinessOS · रिफंड नीति ड्राफ्ट","BusinessOS · Data lifecycle draft":"BusinessOS · डेटा जीवनचक्र ड्राफ्ट",
"BUSINESSOS HELP CENTER":"BUSINESSOS सहायता केंद्र","Help and product guidance":"सहायता और उत्पाद मार्गदर्शन",
"This help center describes the current public website and the product's development status. It does not imply that planned application modules are live.":"यह सहायता केंद्र वर्तमान सार्वजनिक वेबसाइट और उत्पाद की विकास स्थिति बताता है। इससे यह न समझें कि प्रस्तावित एप्लिकेशन मॉड्यूल लाइव हैं।",
"What is BusinessOS?":"BusinessOS क्या है?","BusinessOS is an India-first business operating system project intended to connect customer relationships, projects, team workflows, websites and operations.":"BusinessOS भारत-केंद्रित बिज़नेस ऑपरेटिंग सिस्टम परियोजना है, जिसका उद्देश्य ग्राहक संबंध, प्रोजेक्ट, टीम वर्कफ़्लो, वेबसाइट और संचालन को जोड़ना है।",
"Can I register or sign in?":"क्या मैं रजिस्टर या साइन इन कर सकता हूँ?","The account access page is under development. It requires a configured Supabase project and end-to-end testing. Public registration is currently paused pending legal approval and secure consent recording.":"अकाउंट एक्सेस पेज विकासाधीन है। इसके लिए Supabase प्रोजेक्ट सेटअप और end-to-end टेस्ट ज़रूरी हैं। कानूनी मंज़ूरी और सुरक्षित consent रिकॉर्डिंग तक सार्वजनिक रजिस्ट्रेशन बंद है.",
"Can I submit a project enquiry?":"क्या मैं प्रोजेक्ट पूछताछ भेज सकता हूँ?","Use the public GitHub project enquiry form. Submissions become public repository issues, so do not include confidential information, personal identifiers, passwords or sensitive customer data.":"सार्वजनिक GitHub प्रोजेक्ट पूछताछ फ़ॉर्म का उपयोग करें। सबमिशन सार्वजनिक रिपॉज़िटरी इश्यू बनते हैं, इसलिए गोपनीय जानकारी, निजी पहचान, पासवर्ड या संवेदनशील ग्राहक डेटा न डालें।",
"Open project enquiry form ↗":"प्रोजेक्ट पूछताछ फ़ॉर्म खोलें ↗","Are AI, billing or customer portals available?":"क्या AI, बिलिंग या ग्राहक पोर्टल उपलब्ध हैं?",
"No. These modules are not live. Their status will change only after implementation and testing.":"नहीं। ये मॉड्यूल लाइव नहीं हैं। लागू करने और टेस्ट के बाद ही उनकी स्थिति बदलेगी।",
"How can I report a website bug?":"वेबसाइट की समस्या कैसे बताएँ?","Report a website issue ↗":"वेबसाइट समस्या बताएँ ↗","Please avoid posting private information or security vulnerabilities in a public issue; responsible disclosure instructions must be added before security reports are invited.":"सार्वजनिक इश्यू में निजी जानकारी या सुरक्षा कमजोरी पोस्ट न करें। सुरक्षा रिपोर्ट आमंत्रित करने से पहले जिम्मेदार खुलासे के निर्देश जोड़ना ज़रूरी है।",
"Where can I read product updates?":"उत्पाद अपडेट कहाँ पढ़ें?","Visit the BusinessOS updates and guides ↗":"BusinessOS अपडेट और गाइड देखें ↗","Legal and data questions":"कानूनी और डेटा संबंधी सवाल",
"Read the current draft documents:":"वर्तमान ड्राफ्ट दस्तावेज़ पढ़ें:","BusinessOS Help Center":"BusinessOS सहायता केंद्र",
"BUSINESSOS JOURNAL":"BUSINESSOS जर्नल","Ideas for more connected work":"बेहतर जुड़े हुए काम के विचार",
"Practical product notes and guides. These articles are educational content, not claims that BusinessOS features are already available.":"व्यावहारिक उत्पाद नोट्स और गाइड। ये लेख जानकारी के लिए हैं, BusinessOS फीचर उपलब्ध होने का दावा नहीं।",
"Why connected business workflows matter":"जुड़े हुए बिज़नेस वर्कफ़्लो क्यों ज़रूरी हैं",
"How customer context, project delivery and operational records can work together without hiding ownership or status.":"ग्राहक जानकारी, प्रोजेक्ट डिलीवरी और संचालन रिकॉर्ड ज़िम्मेदारी या स्थिति छिपाए बिना कैसे साथ काम कर सकते हैं।",
"Building business software with security from day one":"पहले दिन से सुरक्षित बिज़नेस सॉफ़्टवेयर बनाना",
"A plain-language introduction to role-based access, tenant boundaries, audit trails and safe handling of secrets.":"भूमिका-आधारित एक्सेस, टेनेंट सीमा, ऑडिट ट्रेल और सीक्रेट सुरक्षित रखने का सरल परिचय।",
"What mobile-first should mean for business software":"बिज़नेस सॉफ़्टवेयर में मोबाइल-फर्स्ट का अर्थ",
"Designing for real tasks, small screens, accessibility and unreliable connectivity.":"वास्तविक काम, छोटी स्क्रीन, एक्सेसिबिलिटी और अस्थिर इंटरनेट के लिए डिज़ाइन।",
"BusinessOS Journal":"BusinessOS जर्नल","PRODUCT GUIDE":"उत्पाद गाइड","ENGINEERING GUIDE":"इंजीनियरिंग गाइड","DESIGN GUIDE":"डिज़ाइन गाइड",
"Why connected business workflows matter":"जुड़े हुए बिज़नेस वर्कफ़्लो क्यों ज़रूरी हैं",
"Small businesses often manage customer conversations, proposals, project tasks and payments in separate places. The challenge is not simply the number of tools: it is the loss of context between steps.":"छोटे व्यवसाय अक्सर ग्राहक बातचीत, प्रस्ताव, प्रोजेक्ट कार्य और भुगतान अलग-अलग जगह संभालते हैं। समस्या केवल टूल की संख्या नहीं, बल्कि हर चरण के बीच जानकारी का खो जाना है।",
"Keep a shared source of truth":"जानकारी का साझा और भरोसेमंद स्रोत रखें",
"A customer record should connect to the enquiry, proposal, approved scope and delivery work. Teams should be able to see the latest approved information without copying it into multiple spreadsheets.":"ग्राहक रिकॉर्ड को पूछताछ, प्रस्ताव, मंज़ूर दायरे और डिलीवरी कार्य से जुड़ना चाहिए। टीम को कई स्प्रेडशीट में कॉपी किए बिना नवीनतम मंज़ूर जानकारी दिखनी चाहिए।",
"Make ownership visible":"ज़िम्मेदारी स्पष्ट रखें",
"Every follow-up and task needs a responsible person, a due date and a clear state. A workflow is useful only when people know what happens next.":"हर फॉलो-अप और काम के लिए ज़िम्मेदार व्यक्ति, अंतिम तारीख और स्पष्ट स्थिति चाहिए। वर्कफ़्लो तभी उपयोगी है जब लोगों को अगला कदम पता हो।",
"Separate access by role":"भूमिका के अनुसार एक्सेस अलग रखें",
"Sales staff may need customer and proposal access, while finance staff need invoice and payment records. Access should follow job responsibilities and be enforced on the server, not just hidden in the interface.":"सेल्स टीम को ग्राहक और प्रस्ताव का एक्सेस चाहिए, जबकि वित्त टीम को इनवॉइस और भुगतान रिकॉर्ड। एक्सेस काम की ज़िम्मेदारी के अनुसार हो और सर्वर पर लागू हो, केवल इंटरफ़ेस में छिपा न हो।",
"Measure only real activity":"केवल वास्तविक गतिविधि मापें",
"Reports should be generated from verified records. Illustrative numbers and mock dashboards must never be presented as live business performance.":"रिपोर्ट सत्यापित रिकॉर्ड से बननी चाहिए। उदाहरण के नंबर और नकली डैशबोर्ड को कभी वास्तविक व्यावसायिक प्रदर्शन न बताएँ।",
"BusinessOS is being developed around these principles. The modules described on the main site are not yet all available.":"BusinessOS इन्हीं सिद्धांतों पर बनाया जा रहा है। मुख्य वेबसाइट पर बताए गए सभी मॉड्यूल अभी उपलब्ध नहीं हैं।",
"← More BusinessOS guides":"← BusinessOS की और गाइड",
"Building business software with security from day one":"पहले दिन से सुरक्षित बिज़नेस सॉफ़्टवेयर बनाना",
"Business applications may contain customer details, commercial documents, staff activity and financial records. Security cannot be postponed until after the interface is finished.":"बिज़नेस ऐप में ग्राहक विवरण, व्यावसायिक दस्तावेज़, स्टाफ गतिविधि और वित्तीय रिकॉर्ड हो सकते हैं। इंटरफ़ेस पूरा होने के बाद तक सुरक्षा टालना सही नहीं।",
"Enforce authorization on the server":"सर्वर पर अनुमति लागू करें",
"Hiding a button is not access control. Every protected request must verify the user's identity, role, workspace membership and permission to access the specific record.":"बटन छिपाना एक्सेस कंट्रोल नहीं है। हर सुरक्षित अनुरोध में उपयोगकर्ता की पहचान, भूमिका, वर्कस्पेस सदस्यता और उस रिकॉर्ड की अनुमति जाँची जानी चाहिए।",
"Isolate each workspace":"हर वर्कस्पेस को अलग रखें",
"Multi-tenant applications need explicit workspace boundaries in database policies and backend queries. Automated tests should attempt cross-workspace reads and writes.":"मल्टी-टेनेंट ऐप में डेटाबेस नीति और बैकएंड क्वेरी में स्पष्ट वर्कस्पेस सीमा होनी चाहिए। ऑटोमेटेड टेस्ट को दूसरे वर्कस्पेस में पढ़ने और लिखने के प्रयास जाँचने चाहिए।",
"Keep secrets out of the browser":"सीक्रेट ब्राउज़र से बाहर रखें",
"Public website code may contain public configuration, but privileged keys, database passwords and provider secrets must remain in server-side secret storage.":"सार्वजनिक वेबसाइट कोड में सार्वजनिक कॉन्फ़िगरेशन हो सकता है, लेकिन विशेष अधिकार वाली कुंजी, डेटाबेस पासवर्ड और प्रोवाइडर सीक्रेट सर्वर-साइड सुरक्षित स्टोरेज में रहें।",
"Keep an audit trail":"ऑडिट रिकॉर्ड रखें",
"Record important changes such as permission updates, exports, approvals and billing actions. Avoid logging passwords, tokens or unnecessary personal content.":"अनुमति बदलाव, एक्सपोर्ट, मंज़ूरी और बिलिंग कार्रवाई जैसे महत्वपूर्ण बदलाव दर्ज करें। पासवर्ड, टोकन या गैरज़रूरी निजी सामग्री लॉग न करें।",
"Test recovery":"रिकवरी की जाँच करें",
"A backup is useful only if it can be restored. Document recovery objectives and run restoration exercises.":"बैकअप तभी उपयोगी है जब उसे वापस बहाल किया जा सके। रिकवरी लक्ष्य लिखें और बहाली अभ्यास करें।",
"These are design principles, not a claim that all BusinessOS security controls have already been deployed.":"ये डिज़ाइन सिद्धांत हैं, यह दावा नहीं कि BusinessOS के सभी सुरक्षा नियंत्रण लागू हो चुके हैं।",
"What mobile-first should mean for business software":"बिज़नेस सॉफ़्टवेयर में मोबाइल-फर्स्ट का अर्थ",
"Mobile-first is not a desktop dashboard squeezed onto a phone. It starts by identifying the most common tasks and making them clear, reachable and forgiving on a small screen.":"मोबाइल-फर्स्ट का अर्थ डेस्कटॉप डैशबोर्ड को फोन में ठूँसना नहीं है। शुरुआत आम काम पहचानकर उन्हें छोटी स्क्रीन पर स्पष्ट, आसानी से पहुँचने योग्य और उपयोग में सरल बनाने से होती है।",
"Prioritize the next action":"अगली कार्रवाई को प्राथमिकता दें",
"Show the information needed to complete the current task. Secondary details can be progressively disclosed instead of competing for attention.":"वर्तमान काम पूरा करने के लिए ज़रूरी जानकारी दिखाएँ। बाकी विवरण ज़रूरत पड़ने पर दिखाएँ ताकि ध्यान न बँटे।",
"Use touch-friendly controls":"टच के अनुकूल कंट्रोल रखें",
"Provide comfortable target sizes, clear focus states and enough spacing to avoid accidental activation.":"कंट्रोल का आकार सुविधाजनक रखें, फोकस स्पष्ट दिखाएँ और गलती से टैप होने से बचाने के लिए पर्याप्त दूरी रखें।",
"Design for variable networks":"बदलते इंटरनेट के लिए डिज़ाइन करें",
"Explain loading, saving, offline and error states. Never imply that a change was saved when the server has not confirmed it.":"लोडिंग, सेव, ऑफलाइन और त्रुटि की स्थिति स्पष्ट बताएँ। सर्वर की पुष्टि के बिना कभी न दिखाएँ कि बदलाव सेव हो गया।",
"Respect accessibility preferences":"एक्सेसिबिलिटी प्राथमिकताओं का सम्मान करें",
"Support keyboard navigation, readable contrast, semantic headings and reduced motion. Accessibility improves reliability for everyone.":"कीबोर्ड नेविगेशन, पढ़ने योग्य कंट्रास्ट, सही हेडिंग और कम मोशन का समर्थन करें। एक्सेसिबिलिटी सभी के लिए उपयोगिता बढ़ाती है।",
"Test on real devices":"असली डिवाइस पर टेस्ट करें",
"Responsive previews are useful, but actual Android and iOS devices reveal keyboard, viewport, touch and performance issues that a desktop simulation may miss.":"रेस्पॉन्सिव प्रीव्यू उपयोगी हैं, लेकिन असली Android और iOS डिवाइस कीबोर्ड, व्यूपोर्ट, टच और परफॉर्मेंस की वे समस्याएँ दिखाते हैं जो डेस्कटॉप सिमुलेशन में छूट सकती हैं।",
"BusinessOS is being designed mobile-first; its complete application experience is still under development.":"BusinessOS को मोबाइल-फर्स्ट बनाया जा रहा है; इसका पूरा एप्लिकेशन अनुभव अभी विकासाधीन है।",
"← More BusinessOS guides":"← BusinessOS की और गाइड"

,"Privacy Policy — BusinessOS":"प्राइवेसी नीति — BusinessOS"
,"Terms of Service — BusinessOS":"सेवा की शर्तें — BusinessOS"
,"Service & Delivery Policy — BusinessOS":"सेवा और डिलीवरी नीति — BusinessOS"
,"Cancellation & Refund Policy — BusinessOS":"रद्दीकरण और रिफंड नीति — BusinessOS"
,"Data Lifecycle Policy — BusinessOS":"डेटा जीवनचक्र नीति — BusinessOS"
,"Help Center — BusinessOS":"सहायता केंद्र — BusinessOS"
,"Insights & Guides — BusinessOS":"जानकारी और गाइड — BusinessOS"
,"Why connected business workflows matter — BusinessOS":"जुड़े हुए बिज़नेस वर्कफ़्लो क्यों ज़रूरी हैं — BusinessOS"
,"Building business software with security from day one — BusinessOS":"पहले दिन से सुरक्षित बिज़नेस सॉफ़्टवेयर बनाना — BusinessOS"
,"What mobile-first should mean for business software — BusinessOS":"बिज़नेस सॉफ़्टवेयर में मोबाइल-फर्स्ट का अर्थ — BusinessOS"
,"Platform":"प्लेटफ़ॉर्म","Blog":"ब्लॉग","21 December 2026":"21 दिसंबर 2026",
"1. Current website status":"1. वेबसाइट की वर्तमान स्थिति","2. Data we may process in future":"2. भविष्य में प्रोसेस किया जा सकने वाला डेटा",
"4. Sharing and processors":"4. डेटा साझा करना और प्रोसेसर","6. Security":"6. सुरक्षा","7. Children":"7. बच्चे","8. Contact and complaints":"8. संपर्क और शिकायतें","9. Changes":"9. बदलाव",
"Terms of Service":"सेवा की शर्तें","2. Future account responsibilities":"2. भविष्य के अकाउंट की ज़िम्मेदारियाँ","3. Acceptable use":"3. स्वीकार्य उपयोग","5. Availability and changes":"5. उपलब्धता और बदलाव","6. Fees, taxes and cancellation":"6. शुल्क, टैक्स और रद्दीकरण","8. Contact":"8. संपर्क",
"1. Scope confirmation":"1. कार्य का दायरा तय करना","3. Review and approval":"3. समीक्षा और मंज़ूरी","4. Delivery and handover":"4. डिलीवरी और हैंडओवर","5. Support":"5. सहायता",
"2. Before payment launch":"2. भुगतान शुरू करने से पहले","3. Future refund handling":"3. भविष्य में रिफंड प्रक्रिया","4. Contact":"4. संपर्क",
"Data Lifecycle Policy":"डेटा जीवनचक्र नीति","2. Access and correction":"2. डेटा एक्सेस और सुधार","3. Deletion":"3. डेटा हटाना","4. Retention schedule":"4. डेटा रखने की अवधि","5. Audit and security records":"5. ऑडिट और सुरक्षा रिकॉर्ड","6. Incident handling":"6. घटना प्रबंधन",
"Help and product guidance":"सहायता और उत्पाद मार्गदर्शन",
"BusinessOS is an India-first business operating system project intended to connect customer relationships, projects, team workflows, websites and operations.":"BusinessOS भारत-केंद्रित बिज़नेस ऑपरेटिंग सिस्टम परियोजना है, जिसका उद्देश्य ग्राहक संबंध, प्रोजेक्ट, टीम वर्कफ़्लो, वेबसाइट और संचालन को जोड़ना है।",
"Not yet. Authentication and account lifecycle are part of a later implementation phase.":"अभी नहीं। लॉगिन और अकाउंट प्रबंधन अगले विकास चरण में हैं।",
"Use the public GitHub project enquiry form. Submissions become public repository issues, so do not include confidential information, personal identifiers, passwords or sensitive customer data.":"सार्वजनिक GitHub प्रोजेक्ट पूछताछ फ़ॉर्म का उपयोग करें। सबमिशन सार्वजनिक रिपॉज़िटरी इश्यू बनते हैं, इसलिए गोपनीय जानकारी, निजी पहचान, पासवर्ड या संवेदनशील ग्राहक डेटा न डालें।",
"Are AI, billing or customer portals available?":"क्या AI, बिलिंग या ग्राहक पोर्टल उपलब्ध हैं?",
"Report a website issue ↗":"वेबसाइट समस्या बताएँ ↗",
"Visit the BusinessOS updates and guides ↗":"BusinessOS अपडेट और गाइड देखें ↗",
"Legal and data questions":"कानूनी और डेटा संबंधी सवाल","Privacy":"प्राइवेसी","Terms":"शर्तें","Service":"सेवा","Refunds":"रिफंड","and":"और","Data lifecycle":"डेटा जीवनचक्र",
"BusinessOS Help Center":"BusinessOS सहायता केंद्र","Ideas for more connected work":"बेहतर जुड़े हुए काम के विचार",
"PRODUCT GUIDE":"उत्पाद गाइड","ENGINEERING GUIDE":"इंजीनियरिंग गाइड","DESIGN GUIDE":"डिज़ाइन गाइड",
"BusinessOS Journal · Product guide":"BusinessOS जर्नल · उत्पाद गाइड","BusinessOS Journal · Engineering guide":"BusinessOS जर्नल · इंजीनियरिंग गाइड" ,"BusinessOS Journal · Design guide":"BusinessOS जर्नल · डिज़ाइन गाइड",
". Please avoid posting private information or security vulnerabilities in a public issue; responsible disclosure instructions must be added before security reports are invited.":"। सार्वजनिक इश्यू में निजी जानकारी या सुरक्षा कमजोरी पोस्ट न करें। सुरक्षा रिपोर्ट आमंत्रित करने से पहले जिम्मेदार खुलासे के निर्देश जोड़ना ज़रूरी है।",
". These are not final legal policies and must be reviewed before customer onboarding.":"। ये अंतिम कानूनी नीतियाँ नहीं हैं और ग्राहक जोड़ने से पहले इनकी समीक्षा आवश्यक है।",
"Help Center":"सहायता केंद्र"

};
const originalTitle=document.title;
const originals=new WeakMap();
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
let node;while((node=walker.nextNode()))originals.set(node,node.nodeValue);
const setLanguage=lang=>{
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){
  const original=originals.get(n);if(original===undefined)continue;
  const key=original.trim();
  if(lang==="hi"&&Object.prototype.hasOwnProperty.call(hi,key))n.nodeValue=original.replace(key,hi[key]);
  else n.nodeValue=original;
 }
 document.documentElement.lang=lang;
 document.title=lang==="hi"?(hi[originalTitle]||originalTitle):originalTitle;
 try{localStorage.setItem("businessos-language",lang);}catch(_){}
 const btn=document.getElementById("public-language");
 if(btn){btn.textContent=lang==="hi"?"English":"हिंदी";btn.setAttribute("aria-label",lang==="hi"?"Switch to English":"हिंदी में बदलें");}
};
const nav=document.querySelector(".public-header nav");
if(nav){const b=document.createElement("button");b.id="public-language";b.type="button";b.className="lang-btn";b.style.marginLeft="8px";nav.appendChild(b);b.addEventListener("click",()=>setLanguage(document.documentElement.lang==="hi"?"en":"hi"));}
let preferred="en";try{preferred=localStorage.getItem("businessos-language")||"en";}catch(_){}
setLanguage(preferred==="hi"?"hi":"en");
})();