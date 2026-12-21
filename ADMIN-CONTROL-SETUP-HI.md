# BusinessOS Point 3 — Admin Control Center Setup (Hindi)

## Added implementation
- Tenant-scoped Admin Control Center: admin.html, admin.css, admin.js.
- Workspace settings: display name, green brand color, contact email, language and timezone.
- Member list, role update and suspend/reactivate controls.
- Secure invitations through Supabase Edge Functions.
- Activity log viewer and settings audit trigger.
- Owner/Admin access is checked against active workspace membership.
- Owner and Super Admin cannot be assigned through the invitation endpoint. Only an existing Owner can invite an Admin or modify an existing Admin.

## Required deployment
1. Fresh Supabase project mein supabase/schema.sql aur migrations 202612210001_auth_tenant_integrity.sql, 202612210002_admin_control_center.sql order mein run karein.
2. Supabase CLI se functions deploy karein: admin-invite aur admin-update-member.
3. Edge Function secrets configure karein: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY. Service role key sirf Supabase secret store mein rahe; kabhi browser config, GitHub files, chat ya commit mein nahi.
4. Email provider/SMTP aur Auth redirect URLs ko AUTHENTICATION-SETUP-HI.md ke mutabik configure karein.
5. supabase-config.js mein Project URL aur publishable/anon public key set karein.
6. Owner account se login karein, workspace banayein, phir admin.html open karein.

## Security boundaries and remaining work
- Membership changes only trusted Edge Functions se hote hain.
- super_admin global platform role is tenant admin screen se grant nahi hota.
- Owner transfer, global Super Admin console, cross-tenant platform operations, MFA enforcement, invitation expiry/resend UI, bulk operations and full audit export remain security-reviewed work.
- RLS policies access control enforce karti hain. UI role check security boundary nahi hai.
- Public enquiry intake private Edge Function abhi separate implementation hai; public GitHub issue forms ko private inbox na samjhein.

## Verification
Static CI checks source syntax and local links. Live Supabase project, email provider, SQL execution, RLS tests and Edge Function deployment ke bina real invitations/admin mutations ko Functional/Tested nahi kaha ja sakta.
