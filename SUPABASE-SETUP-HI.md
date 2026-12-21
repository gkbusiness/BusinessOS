# Supabase setup for BusinessOS (Hindi)

## 1. Project banao
1. Supabase dashboard par naya project create karo.
2. Region apne primary users ke kareeb choose karo; availability, data residency aur pricing verify karo.
3. Strong database password password manager mein rakho; GitHub par kabhi commit mat karo.

## 2. Database schema aur migration
Fresh/empty BusinessOS project mein:
1. SQL Editor kholo aur `supabase/schema.sql` run karo.
2. Phir `supabase/migrations/202612210001_auth_tenant_integrity.sql` run karo.
3. Tables, RLS aur triggers verify karo. Existing production DB par bina migration review ke base schema dobara mat chalao.

## 3. Authentication settings
1. Authentication → Providers mein Email provider enable karo.
2. Email confirmation enabled rakho. Supabase Auth CAPTCHA/bot protection aur rate limits configure karo. Public signup code mein default se disabled hai; legal approval aur server-verified consent capture ke baad hi enable karna.
3. Authentication → URL Configuration mein Site URL `https://gkbusiness.github.io/BusinessOS/` set karo.
4. Redirect allowlist mein `https://gkbusiness.github.io/BusinessOS/auth.html` aur `https://gkbusiness.github.io/BusinessOS/auth.html?mode=recovery` add karo.
5. Local testing ke liye exact local server URL add karo, jaise `http://localhost:5500/auth.html` aur recovery URL.
6. Production se pehle custom SMTP/email sender, sender-domain verification aur delivery limits review karo.

## 4. Browser client configuration
Repository mein `supabase-config.js` kholo:
- `SUPABASE_URL` mein Project URL.
- `SUPABASE_ANON_KEY` mein publishable key (ya legacy anon/public key).

Yeh public browser configuration hai. **Service-role/secret key kabhi yahan nahi.** Privileged keys sirf server-side secret manager/Edge Functions mein.

## 5. Security behavior
- Auth user create hone par profile trigger profile record banata hai.
- Tenant creator first Owner membership paata hai.
- Membership/role writes browser se blocked hain.
- Project/customer/task/assignee relationships same tenant mein validate hote hain.
- Public contact enquiries ke liye direct anonymous table writes disabled hain; rate-limited Edge Function abhi implement honi baaki hai.

Detailed steps and test checklist: `AUTHENTICATION-SETUP-HI.md`.

## 6. Verification checklist
- [ ] Base schema and migration execute without error.
- [ ] Email signup, verification, sign-in, reset and sign-out work.
- [ ] Session persists and expires as expected.
- [ ] New user profile trigger works.
- [ ] Anonymous access to private tables is denied.
- [ ] Cross-tenant read/write and cross-tenant foreign references fail.
- [ ] Browser cannot create/promote memberships.
- [ ] No secret keys are present in client files or Git history.

Supabase project credentials have not yet been configured in this repository. Until real end-to-end checks pass, Authentication remains In Development, not Functional/Released.
