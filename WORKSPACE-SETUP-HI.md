# BusinessOS Workspace Setup (Hindi)

## क्या जोड़ा गया है

`workspace.html` authenticated workspace console है। यह Supabase से वास्तविक records पढ़ता है और database Row Level Security (RLS) के माध्यम से tenant scope लागू करता है।

अभी उपलब्ध modules:
- Leads: list और create
- Customers: list और create
- Projects: list और create
- Tasks: list और create
- Workspace switcher: जिन workspaces की active membership है
- Overview counts: Supabase से live record counts

यह पूरा Universal Admin Control Center नहीं है। अभी invitations, role changes, user management, platform-wide controls, audit viewer, billing, settings और destructive/edit workflows उपलब्ध नहीं हैं।

## आवश्यक सेटअप

1. पहले `AUTHENTICATION-SETUP-HI.md` के अनुसार Supabase project बनाएं।
2. `supabase/schema.sql` और उसके बाद migrations को सही क्रम में run करें।
3. Email provider, Site URL और Redirect URLs configure करें।
4. Public signup अभी जानबूझकर बंद है। जब तक legal review और server-verified consent workflow तैयार न हो, इसे enable न करें। परीक्षण के लिए Supabase Dashboard → Authentication → Users से नियंत्रित test user बनाएं।
5. Test user से `auth.html` पर sign in करें।
6. Sign-in के बाद `workspace.html` खोलें।
7. पहली बार workspace बनाएं। Database trigger creator को उस workspace का Owner membership देता है।
8. Leads, Customers, Projects और Tasks में test records बनाकर verify करें।

## सुरक्षा

- Browser में केवल Project URL और publishable/anon key रखें।
- `service_role` या `sb_secret_` key कभी frontend में न रखें।
- UI role label केवल membership row से आता है; यह server/database authorization का विकल्प नहीं है।
- हर query RLS policies के अधीन है। Cross-tenant isolation को दो अलग test accounts और workspaces से जाँचें।
- Production में जाने से पहले invitation/role-management को trusted Edge Function/RPC में लागू करें, MFA/rate limits configure करें और audit logging verify करें।

## अभी शेष

- Record edit/delete और bulk actions
- Secure invitation and role-management workflow
- Platform Super Admin control plane
- Tenant settings, branding and permissions UI
- Private public-enquiry Edge Function and admin inbox
- Automated RLS tests, manual Android/Windows QA
- Supabase project configuration and end-to-end verification
- Legal review and production approval

Feature status: **In Development** until configured and tested against a real Supabase project.