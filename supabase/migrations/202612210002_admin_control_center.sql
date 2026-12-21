-- BusinessOS Point 3: tenant administration foundation
-- Apply after schema.sql and 202612210001_auth_tenant_integrity.sql.
-- No browser-side membership writes or Super Admin self-provisioning.
create table if not exists public.tenant_settings (
  tenant_id uuid primary key references public.tenants(id) on delete cascade,
  display_name text not null default 'BusinessOS Workspace' check (char_length(trim(display_name)) between 2 and 120),
  brand_primary text not null default '#16834A' check (brand_primary ~ '^#[0-9A-Fa-f]{6}$'),
  contact_email text,
  default_language text not null default 'en' check (default_language in ('en','hi')),
  timezone text not null default 'Asia/Kolkata',
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists memberships_tenant_status_created_idx on public.memberships(tenant_id,status,created_at desc);
alter table public.tenant_settings enable row level security;
drop policy if exists "Members read tenant settings" on public.tenant_settings;
create policy "Members read tenant settings" on public.tenant_settings for select to authenticated using (public.is_active_member(tenant_id));
drop policy if exists "Tenant admins create settings" on public.tenant_settings;
create policy "Tenant admins create settings" on public.tenant_settings for insert to authenticated with check (public.has_tenant_role(tenant_id,array['owner','admin']::public.member_role[]));
drop policy if exists "Tenant admins update settings" on public.tenant_settings;
create policy "Tenant admins update settings" on public.tenant_settings for update to authenticated using (public.has_tenant_role(tenant_id,array['owner','admin']::public.member_role[])) with check (public.has_tenant_role(tenant_id,array['owner','admin']::public.member_role[]));
grant select,insert,update on public.tenant_settings to authenticated;
drop trigger if exists tenant_settings_set_updated_at on public.tenant_settings;
create trigger tenant_settings_set_updated_at before update on public.tenant_settings for each row execute function public.set_updated_at();
create or replace function public.audit_tenant_settings_change()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.activity_logs(tenant_id,actor_id,action,entity_type,entity_id,metadata)
  values(new.tenant_id,(select auth.uid()),case when tg_op='INSERT' then 'tenant.settings.created' else 'tenant.settings.updated' end,'tenant_settings',new.tenant_id,
    jsonb_build_object('display_name',new.display_name,'brand_primary',new.brand_primary,'default_language',new.default_language,'timezone',new.timezone));
  return new;
end; $$;
drop trigger if exists tenant_settings_audit on public.tenant_settings;
create trigger tenant_settings_audit after insert or update on public.tenant_settings for each row execute function public.audit_tenant_settings_change();
drop policy if exists "Tenant admins read member profiles" on public.profiles;
create policy "Tenant admins read member profiles" on public.profiles for select to authenticated using (
  exists (select 1 from public.memberships mine join public.memberships theirs on theirs.tenant_id=mine.tenant_id
    where mine.user_id=(select auth.uid()) and mine.status='active' and mine.role in ('owner','admin')
      and theirs.user_id=profiles.id and theirs.status in ('active','invited','suspended'))
);
-- Membership mutations remain unavailable to browser clients. Deploy the Edge Functions documented in ADMIN-CONTROL-SETUP-HI.md.

-- Prevent tenant reassignment and derive audit actor from the verified JWT.
create or replace function public.protect_tenant_settings_identity()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.tenant_id is distinct from old.tenant_id then
    raise exception 'tenant settings cannot be moved between workspaces' using errcode = '42501';
  end if;
  new.updated_by := (select auth.uid());
  return new;
end;
$$;
drop trigger if exists tenant_settings_protect_identity on public.tenant_settings;
create trigger tenant_settings_protect_identity before update on public.tenant_settings
for each row execute function public.protect_tenant_settings_identity();
