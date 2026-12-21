-- BusinessOS initial Supabase schema
-- Apply in a fresh Supabase project using the SQL Editor or Supabase CLI.
-- This is a secure starter foundation, not the complete BusinessOS schema.

create extension if not exists pgcrypto;

create type public.member_role as enum (
  'owner','super_admin','admin','manager','sales_staff',
  'project_manager','developer','designer','support_staff','finance_staff','customer'
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  preferred_language text not null default 'en' check (preferred_language in ('en','hi')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$'),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.member_role not null default 'customer',
  status text not null default 'active' check (status in ('invited','active','suspended')),
  created_at timestamptz not null default now(),
  unique (tenant_id,user_id)
);

create index memberships_user_tenant_idx on public.memberships(user_id,tenant_id);

-- The tenant creator becomes its first owner atomically.
create or replace function public.add_tenant_creator_as_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $
begin
  insert into public.memberships(tenant_id,user_id,role,status)
  values(new.id,new.created_by,'owner','active');
  return new;
end;
$;

drop trigger if exists tenant_creator_membership on public.tenants;
create trigger tenant_creator_membership
after insert on public.tenants
for each row execute procedure public.add_tenant_creator_as_owner();


create table public.customers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 160),
  email text,
  phone text,
  notes text,
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 160),
  email text,
  phone text,
  source text,
  status text not null default 'new' check (status in ('new','contacted','interested','proposal_sent','negotiation','converted','lost')),
  assigned_to uuid references auth.users(id),
  notes text,
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  name text not null check (char_length(trim(name)) between 2 and 180),
  description text,
  status text not null default 'planned' check (status in ('planned','in_progress','on_hold','review','completed','cancelled')),
  start_date date,
  due_date date,
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (due_date is null or start_date is null or due_date >= start_date)
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 200),
  description text,
  status text not null default 'todo' check (status in ('todo','in_progress','blocked','review','done')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  assigned_to uuid references auth.users(id),
  due_at timestamptz,
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 160),
  email text not null check (char_length(email) <= 254),
  phone text,
  service text,
  message text not null check (char_length(trim(message)) between 5 and 5000),
  status text not null default 'new' check (status in ('new','reviewing','replied','closed','spam')),
  created_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index customers_tenant_created_idx on public.customers(tenant_id,created_at desc);
create index leads_tenant_status_idx on public.leads(tenant_id,status,created_at desc);
create index projects_tenant_status_idx on public.projects(tenant_id,status,created_at desc);
create index tasks_tenant_project_idx on public.tasks(tenant_id,project_id,status);
create index activity_tenant_created_idx on public.activity_logs(tenant_id,created_at desc);

-- Security-definer membership check avoids recursive membership RLS policies.
create or replace function public.is_active_member(target_tenant uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.memberships m
    where m.tenant_id = target_tenant
      and m.user_id = (select auth.uid())
      and m.status = 'active'
  );
$$;

create or replace function public.has_tenant_role(target_tenant uuid, allowed_roles public.member_role[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.memberships m
    where m.tenant_id = target_tenant
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and m.role = any(allowed_roles)
  );
$$;

revoke all on function public.is_active_member(uuid) from public;
revoke all on function public.has_tenant_role(uuid,public.member_role[]) from public;
grant execute on function public.is_active_member(uuid) to authenticated;
grant execute on function public.has_tenant_role(uuid,public.member_role[]) to authenticated;

-- Create a profile automatically for each newly registered Auth user.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles(id,full_name)
  values(new.id,coalesce(new.raw_user_meta_data ->> 'full_name',''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.tenants enable row level security;
alter table public.memberships enable row level security;
alter table public.customers enable row level security;
alter table public.leads enable row level security;
alter table public.projects enable row level security;
alter table public.tasks enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.activity_logs enable row level security;

create policy "Users read own profile" on public.profiles
for select to authenticated using (id = (select auth.uid()));
create policy "Users update own profile" on public.profiles
for update to authenticated using (id = (select auth.uid()))
with check (id = (select auth.uid()));

create policy "Members read their tenants" on public.tenants
for select to authenticated using (public.is_active_member(id));
create policy "Authenticated users create tenant" on public.tenants
for insert to authenticated with check (created_by = (select auth.uid()));
create policy "Tenant admins update tenant" on public.tenants
for update to authenticated
using (public.has_tenant_role(id,array['owner','super_admin','admin']::public.member_role[]))
with check (public.has_tenant_role(id,array['owner','super_admin','admin']::public.member_role[]));

create policy "Members read memberships in tenant" on public.memberships
for select to authenticated using (public.is_active_member(tenant_id));
-- Membership creation/invitation and role changes must be performed by trusted server-side admin workflows.
create policy "Tenant admins manage memberships" on public.memberships
for all to authenticated
using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin']::public.member_role[]))
with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin']::public.member_role[]));

create policy "Members read customers" on public.customers
for select to authenticated using (public.is_active_member(tenant_id));
create policy "Authorized staff create customers" on public.customers
for insert to authenticated with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','sales_staff']::public.member_role[]));
create policy "Authorized staff update customers" on public.customers
for update to authenticated
using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','sales_staff','support_staff']::public.member_role[]))
with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','sales_staff','support_staff']::public.member_role[]));
create policy "Tenant admins delete customers" on public.customers
for delete to authenticated using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin']::public.member_role[]));

create policy "Members read leads" on public.leads
for select to authenticated using (public.is_active_member(tenant_id));
create policy "Sales team create leads" on public.leads
for insert to authenticated with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','sales_staff']::public.member_role[]));
create policy "Sales team update leads" on public.leads
for update to authenticated
using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','sales_staff']::public.member_role[]))
with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','sales_staff']::public.member_role[]));
create policy "Admins delete leads" on public.leads
for delete to authenticated using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin']::public.member_role[]));

create policy "Members read projects" on public.projects
for select to authenticated using (public.is_active_member(tenant_id));
create policy "Project team create projects" on public.projects
for insert to authenticated with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','project_manager']::public.member_role[]));
create policy "Project team update projects" on public.projects
for update to authenticated
using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','project_manager']::public.member_role[]))
with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','project_manager']::public.member_role[]));
create policy "Admins delete projects" on public.projects
for delete to authenticated using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin']::public.member_role[]));

create policy "Members read tasks" on public.tasks
for select to authenticated using (public.is_active_member(tenant_id));
create policy "Project team create tasks" on public.tasks
for insert to authenticated with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','project_manager']::public.member_role[]));
create policy "Project team update tasks" on public.tasks
for update to authenticated
using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','project_manager','developer','designer']::public.member_role[]))
with check (public.has_tenant_role(tenant_id,array['owner','super_admin','admin','manager','project_manager','developer','designer']::public.member_role[]));
create policy "Admins delete tasks" on public.tasks
for delete to authenticated using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin']::public.member_role[]));

-- Public form accepts enquiries; only trusted backend/admin may read them.
-- Public enquiries must be submitted through a rate-limited Edge Function.
-- Do not grant direct anonymous table writes from the browser.
create policy "No public enquiry reads" on public.contact_enquiries
for select to authenticated using (false);

create policy "Members read activity logs" on public.activity_logs
for select to authenticated using (public.has_tenant_role(tenant_id,array['owner','super_admin','admin']::public.member_role[]));
-- Inserts should be made by trusted server-side workflows to prevent forged audit records.

grant select,update on public.profiles to authenticated;
grant select,insert,update on public.tenants to authenticated;
grant select,insert,update,delete on public.memberships to authenticated;
grant select,insert,update,delete on public.customers to authenticated;
grant select,insert,update,delete on public.leads to authenticated;
grant select,insert,update,delete on public.projects to authenticated;
grant select,insert,update,delete on public.tasks to authenticated;
-- Contact enquiry inserts are intentionally withheld from browser roles.
grant select on public.activity_logs to authenticated;

-- Never place the Supabase service_role key in browser JavaScript.
