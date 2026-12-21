# BusinessOS Authentication Setup (Hindi)

## वर्तमान स्थिति

Authentication code branch par taiyar hai, lekin **abhi live/connected nahi hai**. Public signup legal review aur server-verified consent capture tak default roop se band hai. Repository mein Supabase URL aur publishable key jaanbujhkar blank hain. Jab tak aap apna Supabase project configure nahi karte, form koi account request network par send nahi karega.

## 1. Supabase project

1. Supabase dashboard mein naya project create karein.
2. Project ke ready hone par **Project Settings → API** (ya API Keys) kholein.
3. Project URL aur browser ke liye **publishable key** (ya legacy anon/public key) copy karein.
4. `service_role`, secret key, database password ya personal access token kabhi copy/share/commit na karein.

## 2. Database

Fresh/empty BusinessOS Supabase project mein:
1. `supabase/schema.sql` ko SQL Editor mein run karein.
2. Uske baad `supabase/migrations/202612210001_auth_tenant_integrity.sql` run karein.
3. Tables aur triggers verify karein. Existing production database par bina migration review ke schema dobara run na karein.

Schema mein Auth user banne par `profiles` row create karne ka trigger hai. Tenant create karne wale user ko first Owner membership milti hai. Browser se membership/role writes intentionally blocked hain.

## 3. Email authentication settings

Supabase Dashboard → Authentication → Providers mein Email provider enable rakhein.

Authentication → URL Configuration:
- Site URL: `https://gkbusiness.github.io/BusinessOS/`
- Redirect URL allowlist mein add karein:
  - `https://gkbusiness.github.io/BusinessOS/auth.html`
  - `https://gkbusiness.github.io/BusinessOS/auth.html?mode=recovery`
- Local testing ke liye apne local server ka exact URL add karein, jaise `http://localhost:5500/auth.html` aur `http://localhost:5500/auth.html?mode=recovery`.

Email confirmation enabled rakhein. Supabase Auth CAPTCHA/bot protection aur rate limits configure karein. Production ke liye SMTP/email delivery limits aur sender domain verify karein. Default test email delivery ko production-grade email service na samjhein.

## 4. Public client config

`supabase-config.js` edit karein:
- `SUPABASE_URL` mein apna Project URL daalein.
- `SUPABASE_ANON_KEY` mein publishable/anon public key daalein.

Yeh dono browser mein visible hote hain. Inka safe hona RLS aur database policies par depend karta hai. **Service-role/secret key yahan kabhi nahi.**

## 5. Authentication test

- [ ] Register with a valid email.
- [ ] Verification email arrives and link returns to `auth.html`.
- [ ] Verified user can sign in.
- [ ] Wrong password is rejected.
- [ ] Forgot-password email arrives and recovery link opens password update.
- [ ] New password works; old password fails.
- [ ] Sign out clears the session.
- [ ] Reload restores a valid session.
- [ ] New Auth user has exactly one profile row.
- [ ] Anonymous user cannot read private tenant tables.
- [ ] Cross-tenant reads/writes are denied.
- [ ] Public browser cannot create or promote memberships.
- [ ] No secret/service-role key exists in Git history or client files.

## 6. What this does not enable yet

Sign-in does not automatically grant Admin, Owner or Super Admin access. New users have no tenant until a secure workspace onboarding flow is implemented. Admin dashboard, staff/customer portals, invitations, role assignment, MFA policy, private enquiry intake and production monitoring are not yet implemented.

Public registration is intentionally disabled in `supabase-config.js` until approved legal terms and server-verified consent capture exist. Do not switch `ALLOW_PUBLIC_SIGNUP` to true before those controls are implemented and reviewed.\n\nThe account page explicitly does not redirect to a fake dashboard. Supabase project configuration and live end-to-end verification are required before marking Authentication as Functional or Tested.
