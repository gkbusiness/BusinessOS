# Android मोबाइल से GitHub पर BusinessOS डालने की गाइड

## ZIP खोलना
1. इस ZIP को डाउनलोड करके Android के Files app में खोलें।
2. Extract करें। आपको `BusinessOS-GitHub-Starter` नाम का folder मिलेगा।
3. Folder के अंदर `index.html`, `css`, `js`, `docs` और `README.md` दिखना चाहिए।

## GitHub repository बनाना
1. Browser में `https://github.com` खोलें और sign in करें।
2. `+` → **New repository** चुनें।
3. Repository name `businessos` रखें।
4. शुरुआत में Public चुनना हो तो याद रखें: public repository का code सभी देख सकते हैं। इसमें कोई secret/private data न रखें।
5. **Create repository** दबाएँ।

## Files upload करना
1. नई repository में **Add file** → **Upload files** चुनें।
2. Extract किए गए folder के अंदर की सभी files/folders चुनें।
3. ध्यान दें: `index.html` repository के root में होना चाहिए; ऐसा नहीं कि `BusinessOS-GitHub-Starter/BusinessOS-GitHub-Starter/index.html` हो।
4. नीचे Commit message में `Add BusinessOS foundation` लिखें।
5. **Commit changes** दबाएँ।

## GitHub Pages चालू करना
1. Repository → **Settings** खोलें।
2. **Pages** section खोलें।
3. Build and deployment में **Deploy from a branch** चुनें।
4. Branch `main`, folder `/(root)` चुनें और Save करें।
5. कुछ मिनट बाद Pages का URL वहीं दिखाई देगा। उसी URL से website खोलें।

## जरूरी बातें
- GitHub Pages सिर्फ static preview host करेगा।
- Login, database, real AI, payments, CRM persistence और secure admin features अभी इस static starter में चालू नहीं हैं।
- API keys, password, WhatsApp private tokens या customer data कभी HTML/JS में न डालें।
- GitHub UI बदल सकता है; अगर button का नाम अलग दिखे तो स्क्रीनशॉट भेजें, उसी स्क्रीन के अनुसार मार्गदर्शन मिलेगा।
