# Supabase setup for BusinessOS (Hindi)

## 1. Project banao
1. Supabase dashboard par account/project create karo.
2. Region choose karte waqt apne users ke kareeb region ko preference do.
3. Strong database password ko password manager mein rakho; GitHub par kabhi commit mat karo.
4. Project ready hone par SQL Editor kholo.

## 2. Database schema lagao
1. Repository ke `supabase/schema.sql` ko kholo.
2. Poora SQL copy karke Supabase SQL Editor mein paste karo.
3. Run karne se pehle confirm karo ki yeh naya/empty BusinessOS project hai. Existing production database par bina migration review ke mat chalao.
4. Run karo aur output/errors check karo.
5. Table Editor mein profiles, tenants, memberships, customers, leads, projects, tasks, contact_enquiries aur activity_logs tables verify karo.
6. Authentication settings mein email confirmation aur redirect URLs ko apne actual deployed domain ke mutabik configure karo.

## 3. Keys ka sahi istemal
- Browser mein sirf Supabase Project URL aur anon/publishable key use ki ja sakti hai; RLS policies ke bina data access enable mat karo.
- `service_role` / secret key sirf trusted server-side Edge Functions ya secret manager mein rahegi.
- Koi bhi key, password ya customer data GitHub commit mein mat daalo.
- Is repository mein abhi production Supabase credentials configured nahi hain.

## 4. Important security behavior
- Tenant creator automatically first Owner membership paata hai.
- Tenant-owned records RLS aur membership helper functions se protected hain.
- Contact enquiry table par direct browser insert intentionally disabled hai. Public form ko rate-limited Supabase Edge Function ke through implement karna hoga.
- Membership invitation/role changes ko production mein trusted admin Edge Function se karna hai.
- Service-role key kabhi frontend JavaScript mein nahi.

## 5. Abhi kya implemented nahi hai
Schema starter scope hai: authentication profile trigger, tenants/memberships, customers, leads, projects, tasks, contact enquiries aur activity log. Quotations, invoices, payment provider, support, notifications, AI usage, automation, file storage policies aur Website Studio tables agle migrations mein aayenge.

## 6. Verification checklist
- [ ] SQL fresh Supabase project mein error-free execute hua.
- [ ] New Auth user ka profile trigger verify hua.
- [ ] Tenant create karne par creator Owner membership verify hui.
- [ ] Do alag test users/tenants se cross-tenant read/write denial test hua.
- [ ] Anonymous browser se private tables access denied.
- [ ] Secret scan mein koi credential commit nahi.
- [ ] Backup/restore and migration rollback process documented.

Schema ko production-ready declare karne se pehle Supabase project par actual execution aur security tests zaroori hain.
