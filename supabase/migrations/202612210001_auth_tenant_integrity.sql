-- BusinessOS authentication and tenant-integrity hardening
-- Apply after supabase/schema.sql in a fresh BusinessOS Supabase project.
-- This migration does not require or contain any secret keys.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists tenants_set_updated_at on public.tenants;
create trigger tenants_set_updated_at before update on public.tenants
for each row execute function public.set_updated_at();

drop trigger if exists customers_set_updated_at on public.customers;
create trigger customers_set_updated_at before update on public.customers
for each row execute function public.set_updated_at();

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at before update on public.leads
for each row execute function public.set_updated_at();

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at before update on public.projects
for each row execute function public.set_updated_at();

drop trigger if exists tasks_set_updated_at on public.tasks;
create trigger tasks_set_updated_at before update on public.tasks
for each row execute function public.set_updated_at();

-- A tenant-owned project cannot reference a customer belonging to another tenant.
create or replace function public.enforce_project_customer_tenant()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.customer_id is not null and not exists (
    select 1 from public.customers c
    where c.id = new.customer_id and c.tenant_id = new.tenant_id
  ) then
    raise exception 'customer must belong to the same workspace as the project'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

drop trigger if exists projects_customer_same_tenant on public.projects;
create trigger projects_customer_same_tenant
before insert or update of tenant_id, customer_id on public.projects
for each row execute function public.enforce_project_customer_tenant();

-- A task cannot point at a project from another tenant, even if a client tampers with IDs.
create or replace function public.enforce_task_project_tenant()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.projects p
    where p.id = new.project_id and p.tenant_id = new.tenant_id
  ) then
    raise exception 'project must belong to the same workspace as the task'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

drop trigger if exists tasks_project_same_tenant on public.tasks;
create trigger tasks_project_same_tenant
before insert or update of tenant_id, project_id on public.tasks
for each row execute function public.enforce_task_project_tenant();

-- Assigned staff must be an active member of the same tenant.
create or replace function public.enforce_lead_assignee_tenant()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.assigned_to is not null and not exists (
    select 1 from public.memberships m
    where m.tenant_id = new.tenant_id
      and m.user_id = new.assigned_to
      and m.status = 'active'
  ) then
    raise exception 'lead assignee must be an active member of the same workspace'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

drop trigger if exists leads_assignee_same_tenant on public.leads;
create trigger leads_assignee_same_tenant
before insert or update of tenant_id, assigned_to on public.leads
for each row execute function public.enforce_lead_assignee_tenant();

create or replace function public.enforce_task_assignee_tenant()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.assigned_to is not null and not exists (
    select 1 from public.memberships m
    where m.tenant_id = new.tenant_id
      and m.user_id = new.assigned_to
      and m.status = 'active'
  ) then
    raise exception 'task assignee must be an active member of the same workspace'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

drop trigger if exists tasks_assignee_same_tenant on public.tasks;
create trigger tasks_assignee_same_tenant
before insert or update of tenant_id, assigned_to on public.tasks
for each row execute function public.enforce_task_assignee_tenant();

-- Authenticated users can only change their own non-privileged profile fields.
-- The table grant and RLS policy already restrict row scope; this trigger prevents
-- future additions from accidentally exposing immutable account identifiers.
create or replace function public.protect_profile_identity()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.id is distinct from old.id then
    raise exception 'profile identity cannot be changed'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect_identity on public.profiles;
create trigger profiles_protect_identity
before update on public.profiles
for each row execute function public.protect_profile_identity();
