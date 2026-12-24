-- LOCAL REVIEW DRAFT ONLY. Never move to supabase/migrations or deploy without a fresh owner review.
-- Deliberately separate unexposed schema. Never trust self-edited auth user_metadata.
begin;
create schema if not exists community_private;
revoke all on schema community_private from public, anon, authenticated, service_role;

create table if not exists community_private.settings (
  singleton boolean primary key default true check(singleton),
  enabled boolean not null default false,
  moderation_ready boolean not null default false,
  teen_enabled boolean not null default false,
  consent_version text not null default 'community-v1-draft'
    check(char_length(consent_version) between 1 and 64)
);
insert into community_private.settings(singleton) values(true) on conflict do nothing;

-- Trusted operator assigns age band only after age verification (no DOB or proof stored here),
-- consent revision and guardian verification for teen cohort are independent gates.
create table if not exists community_private.admission (
  user_id uuid primary key references auth.users(id) on delete cascade,
  member_key uuid not null unique default gen_random_uuid(),
  cohort text not null check(cohort in ('teen','adult')),
  state text not null default 'pending' check(state in ('pending','approved','suspended')),
  age_verified_at timestamptz,
  operator_approved_at timestamptz,
  guardian_verified_at timestamptz,
  consent_version text,
  consent_at timestamptz,
  revoked_at timestamptz,
  check ((consent_version is null)=(consent_at is null))
);
create table if not exists community_private.rooms (
  id uuid primary key default gen_random_uuid(),
  cohort text not null check(cohort in ('teen','adult')),
  title text not null check(char_length(btrim(title)) between 1 and 80),
  active boolean not null default false
);
create table if not exists community_private.membership (
  room_id uuid not null references community_private.rooms(id) on delete cascade,
  user_id uuid not null references community_private.admission(user_id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key(room_id,user_id)
);
create index if not exists community_membership_by_user on community_private.membership(user_id, room_id);

create table if not exists community_private.posts (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references community_private.rooms(id) on delete cascade,
  author_id uuid not null references community_private.admission(user_id) on delete cascade,
  body text not null check(char_length(body) between 1 and 500),
  created_at timestamptz not null default now(),
  hidden_at timestamptz,
  withdrawn_at timestamptz
);
create index if not exists community_posts_room on community_private.posts(room_id,created_at desc,id);
create index if not exists community_posts_author on community_private.posts(author_id,created_at desc);

-- No free-form identity, nickname, email, actual age, location, school or contact field.
create table if not exists community_private.profiles (
  user_id uuid primary key references community_private.admission(user_id) on delete cascade,
  opted_in boolean not null default false,
  goal text not null check(goal in ('STEM','English','Loyiha')),
  level text not null check(level in ('A2','B1','B2','C1')),
  interest text not null check(interest in ('Muhandislik','Ingliz tili','Dasturlash','Dizayn'))
);
create table if not exists community_private.blocks (
  owner_id uuid not null references community_private.admission(user_id) on delete cascade,
  blocked_id uuid not null references community_private.admission(user_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(owner_id,blocked_id),
  check(owner_id<>blocked_id)
);
create index if not exists community_block_reverse on community_private.blocks(blocked_id,owner_id);

-- Verified adult staff only. Explicitly assigned cohort review, never cross-cohort peer access.
create table if not exists community_private.moderators (
  user_id uuid not null references community_private.admission(user_id) on delete cascade,
  cohort text not null check(cohort in ('teen','adult')),
  active boolean not null default false,
  primary key(user_id,cohort)
);
create table if not exists community_private.reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references community_private.posts(id) on delete cascade,
  reporter_id uuid not null references community_private.admission(user_id) on delete cascade,
  reason text not null check(reason in ('abuse','contact','spam','age_safety','other')),
  status text not null default 'pending' check(status in ('pending','hidden','restored','dismissed')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  unique(post_id,reporter_id)
);
create index if not exists community_reports_by_reporter on community_private.reports(reporter_id,created_at desc);
create index if not exists community_reports_queue on community_private.reports(status,created_at,id);
-- No copy of content or personal details in audit; preserve decisions across report/account deletion
-- only according to a future, explicitly approved retention policy.
create table if not exists community_private.moderation_audit (
  id uuid primary key default gen_random_uuid(),
  moderator_id uuid references community_private.admission(user_id) on delete set null,
  report_id uuid references community_private.reports(id) on delete set null,
  post_id uuid references community_private.posts(id) on delete set null,
  cohort text not null check(cohort in ('teen','adult')),
  action text not null check(action in ('hide','restore','dismiss')),
  occurred_at timestamptz not null default now()
);
create table if not exists community_private.rate_events (
  user_id uuid not null references community_private.admission(user_id) on delete cascade,
  category text not null check(category in ('join','post','report','block','profile','moderate')),
  occurred_at timestamptz not null default clock_timestamp()
);
create index if not exists community_rate_window on community_private.rate_events(user_id,category,occurred_at desc);
-- All tables inaccessible by direct client access. No policy means deny under RLS.
alter table community_private.settings enable row level security;
alter table community_private.admission enable row level security;
alter table community_private.rooms enable row level security;
alter table community_private.membership enable row level security;
alter table community_private.posts enable row level security;
alter table community_private.profiles enable row level security;
alter table community_private.blocks enable row level security;
alter table community_private.moderators enable row level security;
alter table community_private.reports enable row level security;
alter table community_private.moderation_audit enable row level security;
alter table community_private.rate_events enable row level security;
revoke all on all tables in schema community_private from public,anon,authenticated,service_role;
revoke all on all sequences in schema community_private from public,anon,authenticated,service_role;

-- Cohort changes must never inherit the prior approval/guardian or consent.
create or replace function community_private.cohort_reset()
returns trigger language plpgsql volatile security definer set search_path=''
as $$
begin
 if old.cohort is distinct from new.cohort then
   new.state:='pending';new.age_verified_at:=null;new.operator_approved_at:=null;
   new.guardian_verified_at:=null;new.consent_version:=null;new.consent_at:=null;new.revoked_at:=now();
   delete from community_private.membership m where m.user_id=old.user_id;
   delete from community_private.profiles p where p.user_id=old.user_id;
   delete from community_private.moderators m where m.user_id=old.user_id;
   update community_private.posts p set withdrawn_at=coalesce(p.withdrawn_at,now()) where p.author_id=old.user_id;
 end if;
 return new;
end $$;
drop trigger if exists community_cohort_reset on community_private.admission;
create trigger community_cohort_reset before update of cohort on community_private.admission
for each row execute function community_private.cohort_reset();

-- Shared trusted gate. No auth.users metadata is queried. Only private operator state.
create or replace function community_private.approved(p_user uuid)
returns boolean language sql stable security definer set search_path=''
as $$
 select coalesce((
   select s.enabled and s.moderation_ready and a.state='approved'
     and a.age_verified_at is not null and a.age_verified_at<=now()
     and a.operator_approved_at is not null and a.operator_approved_at<=now()
     and (a.cohort='adult' or (s.teen_enabled and a.guardian_verified_at is not null and a.guardian_verified_at<=now()))
   from community_private.admission a cross join community_private.settings s
   where a.user_id=p_user and s.singleton
 ),false)
$$;
create or replace function community_private.enabled(p_user uuid)
returns boolean language sql stable security definer set search_path=''
as $$
 select community_private.approved(p_user) and coalesce((
   select a.consent_at is not null and a.consent_at<=now()
    and a.consent_version=s.consent_version and a.revoked_at is null
   from community_private.admission a cross join community_private.settings s
   where a.user_id=p_user and s.singleton
 ),false)
$$;
create or replace function community_private.require_access()
returns community_private.admission language plpgsql stable security definer set search_path=''
as $$
declare a community_private.admission;
begin
 if auth.uid() is null or not community_private.enabled(auth.uid()) then raise exception 'community_denied' using errcode='P0001'; end if;
 select * into a from community_private.admission where user_id=auth.uid();
 return a;
end $$;
create or replace function community_private.room_allowed(p_room uuid,p_user uuid,p_joined boolean)
returns boolean language sql stable security definer set search_path=''
as $$
 select community_private.enabled(p_user) and exists (
   select 1 from community_private.rooms r join community_private.admission a on a.user_id=p_user
   where r.id=p_room and r.active and r.cohort=a.cohort
   and (not p_joined or exists(select 1 from community_private.membership m where m.room_id=r.id and m.user_id=p_user))
 )
$$;
create or replace function community_private.blocked(a uuid,b uuid)
returns boolean language sql stable security definer set search_path=''
as $$
 select exists(select 1 from community_private.blocks bl where (bl.owner_id=a and bl.blocked_id=b) or (bl.owner_id=b and bl.blocked_id=a))
$$;
create or replace function community_private.visible_post(p_post uuid,p_viewer uuid)
returns boolean language sql stable security definer set search_path=''
as $$
 select exists (
   select 1 from community_private.posts p
   where p.id=p_post and p.hidden_at is null and p.withdrawn_at is null
     and community_private.room_allowed(p.room_id,p_viewer,true)
     and community_private.room_allowed(p.room_id,p.author_id,true)
     and not community_private.blocked(p_viewer,p.author_id)
 )
$$;
-- Lock actor before count and insert using NO KEY UPDATE: same-user writes still serialize,
-- but FK KEY SHARE on another actor (e.g. opposite block requests) does not deadlock.
-- Successful actions only; repeated failures need separate gateway rate limiting before public launch.
create or replace function community_private.rate_limit(p_user uuid,p_category text,p_cap int,p_period interval)
returns void language plpgsql volatile security definer set search_path=''
as $$
begin
 perform 1 from community_private.admission a where a.user_id=p_user for no key update;
 if not found or not community_private.enabled(p_user) then raise exception 'community_denied' using errcode='P0001'; end if;
 if (select count(*) from community_private.rate_events e where e.user_id=p_user and e.category=p_category and e.occurred_at>clock_timestamp()-p_period)>=p_cap
 then raise exception 'community_rate_limit' using errcode='P0001'; end if;
 -- Prune own expired events only. Separate operational global TTL job is required.
 delete from community_private.rate_events e where e.user_id=p_user and e.occurred_at<clock_timestamp()-interval '2 days';
 insert into community_private.rate_events(user_id,category) values(p_user,p_category);
end $$;

-- Reject common contact data, external URLs, handles and markup; bypassable heuristic,
-- not a substitute for human review or production abuse classification.
create or replace function community_private.safe_text(p_body text)
returns text language plpgsql immutable set search_path=''
as $$
declare v text:=btrim(coalesce(p_body,''));
begin
 if char_length(v) not between 1 and 500 or v ~ '[[:cntrl:]<>@]'
    or v ~* '(https?\s*:|www\s*\.|\m[a-z0-9-]+\.(com|net|org|uz|me|io|edu|gov|ru|co)\M)'
    or v ~ '(\+?[0-9][[:space:]().-]*){7,}'
 then raise exception 'community_unsafe_text' using errcode='P0001'; end if;
 return v;
end $$;
create or replace function community_private.may_moderate(p_user uuid,p_cohort text)
returns boolean language sql stable security definer set search_path=''
as $$
 select community_private.enabled(p_user) and exists(
  select 1 from community_private.admission a join community_private.moderators m on m.user_id=a.user_id
  where a.user_id=p_user and a.cohort='adult' and m.cohort=p_cohort and m.active)
 and (p_cohort='adult' or (p_cohort='teen' and exists(select 1 from community_private.settings s where s.singleton and s.teen_enabled)))
$$;

-- Public function names are the only proposed client surface, EXECUTE restricted at the end.
create or replace function public.community_consent(p_version text,p_accept boolean)
returns boolean language plpgsql volatile security definer set search_path=''
as $$
begin
 if auth.uid() is null then raise exception 'community_denied' using errcode='P0001'; end if;
 perform 1 from community_private.admission a where a.user_id=auth.uid() for no key update;
 if not found then raise exception 'community_denied' using errcode='P0001'; end if;
 if p_accept is not true then
   update community_private.admission a set revoked_at=now() where a.user_id=auth.uid();
   update community_private.posts p set withdrawn_at=coalesce(p.withdrawn_at,now()) where p.author_id=auth.uid();
   delete from community_private.profiles p where p.user_id=auth.uid();
   delete from community_private.membership m where m.user_id=auth.uid();
   return false;
 end if;
 if not community_private.approved(auth.uid()) or p_version is null
  or not exists(select 1 from community_private.settings s where s.singleton and s.consent_version=p_version)
 then raise exception 'community_denied' using errcode='P0001'; end if;
 update community_private.admission a set consent_at=now(),consent_version=p_version,revoked_at=null where a.user_id=auth.uid();
 return true;
end $$;
create or replace function public.community_rooms()
returns table(room_id uuid,title text,joined boolean) language plpgsql stable security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access();
begin
 return query select r.id,r.title,exists(select 1 from community_private.membership m where m.room_id=r.id and m.user_id=a.user_id)
 from community_private.rooms r where r.active and r.cohort=a.cohort order by r.title,r.id;
end $$;
create or replace function public.community_join(p_room uuid,p_join boolean)
returns boolean language plpgsql volatile security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access();
begin
 perform community_private.rate_limit(a.user_id,'join',30,interval '1 hour');
 if p_join is null or not community_private.room_allowed(p_room,a.user_id,false) then raise exception 'community_denied' using errcode='P0001'; end if;
 if p_join then
   insert into community_private.membership(room_id,user_id) values(p_room,a.user_id) on conflict do nothing;
 else
   delete from community_private.membership m where m.room_id=p_room and m.user_id=a.user_id;
 end if;
 return p_join;
end $$;
create or replace function public.community_post(p_room uuid,p_body text)
returns uuid language plpgsql volatile security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access(); v_id uuid; v_body text:=community_private.safe_text(p_body);
begin
 perform community_private.rate_limit(a.user_id,'post',10,interval '1 minute');
 if not community_private.room_allowed(p_room,a.user_id,true) then raise exception 'community_denied' using errcode='P0001'; end if;
 if (select count(*) from community_private.posts p where p.author_id=a.user_id and p.created_at>now()-interval '1 day')>=100
 then raise exception 'community_rate_limit' using errcode='P0001'; end if;
 insert into community_private.posts(room_id,author_id,body) values(p_room,a.user_id,v_body) returning id into v_id;
 return v_id;
end $$;
create or replace function public.community_posts(p_room uuid,p_limit integer default 30,p_before timestamptz default null)
returns table(post_id uuid,member_key uuid,body text,created_at timestamptz,mine boolean)
language plpgsql stable security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access();
begin
 if not community_private.room_allowed(p_room,a.user_id,true) then raise exception 'community_denied' using errcode='P0001'; end if;
 return query select p.id,author.member_key,p.body,p.created_at,p.author_id=a.user_id
 from community_private.posts p join community_private.admission author on author.user_id=p.author_id
 where p.room_id=p_room and (p_before is null or p.created_at<p_before)
  and community_private.visible_post(p.id,a.user_id)
 order by p.created_at desc,p.id desc limit least(greatest(coalesce(p_limit,30),1),50);
end $$;

create or replace function public.community_profile(p_opt_in boolean,p_goal text default null,p_level text default null,p_interest text default null)
returns boolean language plpgsql volatile security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access();
begin
 perform community_private.rate_limit(a.user_id,'profile',20,interval '1 hour');
 if p_opt_in is not true then delete from community_private.profiles p where p.user_id=a.user_id;return false;end if;
 if p_goal is null or p_goal not in ('STEM','English','Loyiha') or p_level is null or p_level not in ('A2','B1','B2','C1')
  or p_interest is null or p_interest not in ('Muhandislik','Ingliz tili','Dasturlash','Dizayn')
 then raise exception 'community_invalid_profile' using errcode='P0001'; end if;
 insert into community_private.profiles(user_id,opted_in,goal,level,interest) values(a.user_id,true,p_goal,p_level,p_interest)
 on conflict(user_id) do update set opted_in=true,goal=excluded.goal,level=excluded.level,interest=excluded.interest;
 return true;
end $$;
-- Suggestion discovery only. No linking, contact, DMs or mutual relationship is created.
create or replace function public.community_suggestions()
returns table(member_key uuid,match_goal boolean,match_level boolean,match_interest boolean)
language plpgsql stable security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access();
begin
 return query select peer.member_key,(p.goal=me.goal),(p.level=me.level),(p.interest=me.interest)
 from community_private.profiles me cross join community_private.profiles p
 join community_private.admission peer on peer.user_id=p.user_id
 where me.user_id=a.user_id and me.opted_in and p.opted_in and p.user_id<>a.user_id
 and peer.cohort=a.cohort and community_private.enabled(peer.user_id)
 and not community_private.blocked(a.user_id,peer.user_id)
 and (p.goal=me.goal or p.level=me.level or p.interest=me.interest)
 order by ((p.goal=me.goal)::int+(p.level=me.level)::int+(p.interest=me.interest)::int) desc,peer.member_key
 limit 30;
end $$;
create or replace function public.community_block(p_member uuid,p_block boolean)
returns boolean language plpgsql volatile security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access(); target uuid;
begin
 perform community_private.rate_limit(a.user_id,'block',30,interval '1 hour');
 if p_block is null then raise exception 'community_denied' using errcode='P0001'; end if;
 select b.user_id into target from community_private.admission b
 where b.member_key=p_member and b.cohort=a.cohort and b.user_id<>a.user_id
 and (community_private.enabled(b.user_id) or exists(select 1 from community_private.blocks x where x.owner_id=a.user_id and x.blocked_id=b.user_id));
 if target is null then raise exception 'community_denied' using errcode='P0001'; end if;
 if p_block then
  insert into community_private.blocks(owner_id,blocked_id) values(a.user_id,target) on conflict do nothing;
 else delete from community_private.blocks x where x.owner_id=a.user_id and x.blocked_id=target;
 end if;
 return p_block;
end $$;

create or replace function public.community_report(p_post uuid,p_reason text)
returns uuid language plpgsql volatile security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access(); v_id uuid;
begin
 perform community_private.rate_limit(a.user_id,'report',10,interval '1 hour');
 if p_reason is null or p_reason not in ('abuse','contact','spam','age_safety','other')
  or not community_private.visible_post(p_post,a.user_id)
  or exists(select 1 from community_private.posts p where p.id=p_post and p.author_id=a.user_id)
 then raise exception 'community_denied' using errcode='P0001'; end if;
 insert into community_private.reports(post_id,reporter_id,reason) values(p_post,a.user_id,p_reason)
 on conflict(post_id,reporter_id) do nothing returning id into v_id;
 if v_id is null then select r.id into v_id from community_private.reports r where r.post_id=p_post and r.reporter_id=a.user_id; end if;
 return v_id;
end $$;
create or replace function public.community_my_reports()
returns table(report_id uuid,reason text,status text,hidden boolean,created_at timestamptz,resolved_at timestamptz)
language plpgsql stable security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access();
begin
 return query select r.id,r.reason,r.status,p.hidden_at is not null,r.created_at,r.resolved_at
 from community_private.reports r join community_private.posts p on p.id=r.post_id
 join community_private.rooms room on room.id=p.room_id
 where r.reporter_id=a.user_id and room.cohort=a.cohort order by r.created_at desc limit 50;
end $$;
create or replace function public.community_moderation_queue(p_cohort text,p_limit int default 30)
returns table(report_id uuid,post_id uuid,reason text,status text,body text,hidden boolean,created_at timestamptz)
language plpgsql stable security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access();
begin
 if not community_private.may_moderate(a.user_id,p_cohort) then raise exception 'community_denied' using errcode='P0001';end if;
 return query select q.id,p.id,q.reason,q.status,p.body,p.hidden_at is not null,q.created_at
 from community_private.reports q join community_private.posts p on p.id=q.post_id
 join community_private.rooms r on r.id=p.room_id
 where r.cohort=p_cohort order by (q.status='pending') desc,q.created_at,q.id
 limit least(greatest(coalesce(p_limit,30),1),50);
end $$;
create or replace function public.community_moderate(p_cohort text,p_report uuid,p_action text)
returns boolean language plpgsql volatile security definer set search_path=''
as $$
declare a community_private.admission:=community_private.require_access(); v_post uuid; v_status text;
begin
 perform community_private.rate_limit(a.user_id,'moderate',60,interval '1 hour');
 if not community_private.may_moderate(a.user_id,p_cohort) or p_action is null or p_action not in ('hide','restore','dismiss')
 then raise exception 'community_denied' using errcode='P0001'; end if;
 -- Lock post before report. Consistent across multiple reports on the same post.
 select p.id into v_post from community_private.reports q join community_private.posts p on p.id=q.post_id
 join community_private.rooms r on r.id=p.room_id
 where q.id=p_report and r.cohort=p_cohort for update of p;
 if v_post is null then raise exception 'community_denied' using errcode='P0001'; end if;
 -- Staff authorization must be live after the potentially blocking post lock.
 -- Lock the assigned staff row (not the JWT or user-editable profile); concurrent
 -- assignment revocation either precedes this write, or waits until it commits.
 -- Ordering: admission actor row -> post row -> moderator assignment row.
 perform 1 from community_private.moderators m
 where m.user_id=a.user_id and m.cohort=p_cohort and m.active for update;
 if not found or not community_private.may_moderate(a.user_id,p_cohort)
 then raise exception 'community_denied' using errcode='P0001'; end if;
 if p_action='hide' then update community_private.posts p set hidden_at=coalesce(p.hidden_at,now()) where p.id=v_post; v_status:='hidden';
 elsif p_action='restore' then update community_private.posts p set hidden_at=null where p.id=v_post; v_status:='restored';
 else v_status:='dismissed';end if;
 update community_private.reports q set status=v_status,resolved_at=now() where q.id=p_report;
 insert into community_private.moderation_audit(moderator_id,report_id,post_id,cohort,action)
 values(a.user_id,p_report,v_post,p_cohort,p_action);
 return true;
end $$;

-- Lock down every function, including defaults from Supabase public schema.
revoke all on all functions in schema community_private from public,anon,authenticated,service_role;
revoke all on function public.community_consent(text,boolean),public.community_rooms(),
 public.community_join(uuid,boolean),public.community_post(uuid,text),public.community_posts(uuid,integer,timestamptz),
 public.community_profile(boolean,text,text,text),public.community_suggestions(),public.community_block(uuid,boolean),
 public.community_report(uuid,text),public.community_my_reports(),public.community_moderation_queue(text,integer),
 public.community_moderate(text,uuid,text) from public,anon,authenticated,service_role;
grant execute on function public.community_consent(text,boolean),public.community_rooms(),
 public.community_join(uuid,boolean),public.community_post(uuid,text),public.community_posts(uuid,integer,timestamptz),
 public.community_profile(boolean,text,text,text),public.community_suggestions(),public.community_block(uuid,boolean),
 public.community_report(uuid,text),public.community_my_reports(),public.community_moderation_queue(text,integer),
 public.community_moderate(text,uuid,text) to authenticated;
commit;
