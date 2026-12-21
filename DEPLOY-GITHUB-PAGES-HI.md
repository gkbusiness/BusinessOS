# GitHub Pages पर BusinessOS वेबसाइट प्रकाशित करें

## वेबसाइट फाइलें
index.html, styles.css और app.js repository के root में एक ही level पर रखें।

## Upload
1. GitHub में gkbusiness/BusinessOS खोलें।
2. सही branch चुनें और Add file → Upload files खोलें।
3. Root-level files upload करें। Existing file बदलने से पहले diff/backup देखें।
4. Commit message लिखें और बदलाव review करें। बेहतर है feature branch और Pull Request से जाँचें।

## Pages setup
1. Repository Settings → Pages खोलें।
2. Deploy from a branch चुनें।
3. Branch main और folder /(root) चुनें।
4. Save करें और deployment complete होने दें।
5. Published URL Android और desktop पर जाँचें।

GitHub Pages केवल static frontend host करता है। Supabase database, authentication, Edge Functions, AI providers और payment services अलग configure/deploy होंगे। कोई secret key public repository में upload न करें.

## Troubleshooting
Blank page पर index path और browser console जाँचें। CSS/JS न चले तो file names और root location जाँचें। Pages deployment status और browser cache देखें। Backend को GitHub Pages पर चलाने की अपेक्षा न रखें.