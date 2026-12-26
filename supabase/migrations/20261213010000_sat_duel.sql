-- Private, unranked invitations. Only explicitly designated questions can enter this pool.
create table if not exists private.sat_duels (
  code text primary key default upper(left(replace(gen_random_uuid()::text,'-',''), 10)),
  host uuid not null references auth.users on delete cascade,
  guest uuid references auth.users on delete cascade check (guest <> host),
  created_at timestamptz not null default clock_timestamp(),
  deadline timestamptz not null default clock_timestamp() + interval '10 minutes',
  ready uuid[] not null default '{}',
  deck jsonb,
  a text[] not null default '{}',
  b text[] not null default '{}'
);
-- Reconnect after a lost final response. Each player dismisses their own result.
alter table private.sat_duels add column if not exists paired_at timestamptz;
alter table private.sat_duels add column if not exists dismissed uuid[] not null default '{}';
create index if not exists sat_duels_host_created_idx on private.sat_duels(host,created_at);
create index if not exists sat_duels_guest_created_idx on private.sat_duels(guest,created_at);
alter table private.sat_duels enable row level security;
revoke all on private.sat_duels from public, anon, authenticated;

create or replace function public.sat_duel(p_action text default 'state', p_code text default null,
  p_index integer default null, p_choice text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  u uuid := auth.uid();
  r private.sat_duels;
  t timestamptz;
  own text[];
  rival text[];
  phase text;
  q jsonb;
  points integer;
  other integer;
begin
  if u is null then raise exception 'sign_in'; end if;
  if p_action is null or p_action not in ('create','join','state','ready','answer','leave') then
    raise exception 'invalid_action';
  end if;
  if p_action in ('create','join') then
    -- Concurrent tabs must resume the same match, even if one request timed out.
    perform pg_advisory_xact_lock(hashtextextended(u::text,1));
    select * into r from private.sat_duels
      where u in (host,guest) and deadline>clock_timestamp()
        and (cardinality(a)<3 or cardinality(b)<3)
      order by created_at desc limit 1 for update;
    if found then
      p_action := 'state';
      p_code := r.code;
    end if;
  end if;
  if p_action = 'create' then
    delete from private.sat_duels where host=u and deadline < now() - interval '1 day';
    if (select count(*) from private.sat_duels where host=u and created_at>now()-interval '10 minutes') >= 6
      then raise exception 'limit'; end if;
    insert into private.sat_duels(host) values(u) returning * into r;
  elsif p_action='state' and p_code is null then
    -- A previously created invitation can be joined after playing a newer room.
    -- Inspect the latest participation first, so older scores never resurface.
    select * into r from private.sat_duels where u in (host,guest)
      order by coalesce(paired_at,created_at) desc limit 1;
    if not found or u=any(r.dismissed)
        or (r.deck is null and r.deadline <= clock_timestamp())
        or r.deadline + interval '10 minutes' <= clock_timestamp()
      then return '{"phase":"home"}'; end if;
  else
    select * into r from private.sat_duels
      where code=p_code and (u in (host,guest) or (p_action='join' and guest is null))
      for update;
    if not found then raise exception 'room'; end if;
  end if;
  t := clock_timestamp();
  if p_action='join' then
    if r.host=u or t>=r.deadline or (r.guest is not null and r.guest<>u) then raise exception 'room'; end if;
    update private.sat_duels set guest=u,paired_at=t where code=r.code returning * into r;
  end if;
  if p_action='leave' and r.deck is null then
    -- Keep closed invites in the creation limit. The partner sees an expired room.
    update private.sat_duels set deadline=t where code=r.code;
    return '{"phase":"home"}';
  end if;
  if p_action='ready' and r.deck is null and r.guest is not null and t<r.deadline and not (u=any(r.ready)) then
    r.ready := array_append(r.ready,u);
    if cardinality(r.ready)=2 then
      select jsonb_agg(d) into r.deck from (
        select id,section,format,passage,stem,options,correct->>'choice' as answer
        from private.filtered_questions(u,'{}'::jsonb)
        where format='mcq' and figure is null and verified_by is not null and 'duel'=any(tags)
          and exists (select 1 from jsonb_array_elements(options) opt where opt->>'key'=correct->>'choice')
        order by random() limit 3
      ) d;
      if coalesce(jsonb_array_length(r.deck),0)<3 then raise exception 'empty_pool'; end if;
      r.deadline := clock_timestamp()+interval '3 minutes';
    end if;
    update private.sat_duels set ready=r.ready,deck=r.deck,deadline=r.deadline where code=r.code;
  end if;
  own := case when u=r.host then r.a else r.b end;
  rival := case when u=r.host then r.b else r.a end;
  if p_action='answer' and r.deck is not null and t<r.deadline and cardinality(own)<3 then
    q := r.deck->cardinality(own);
    if p_index is distinct from cardinality(own) or not exists (
      select 1 from jsonb_array_elements(q->'options') opt where opt->>'key'=p_choice
    ) then raise exception 'stale'; end if;
    own := array_append(own,p_choice);
    update private.sat_duels set a=case when u=host then own else a end,
      b=case when u=guest then own else b end where code=r.code;
  end if;
  phase := case when r.deck is null then
    case when t>=r.deadline then 'expired' else 'waiting' end
    when t>=r.deadline or (cardinality(own)=3 and cardinality(rival)=3) then 'done'
    else 'playing' end;
  if phase='done' and p_action='leave' then
    if not (u=any(r.dismissed)) then
      update private.sat_duels set dismissed=array_append(dismissed,u) where code=r.code;
    end if;
    return '{"phase":"home"}';
  end if;
  if phase='done' then
    select count(*) filter(where own[i]=r.deck->(i-1)->>'answer'),
           count(*) filter(where rival[i]=r.deck->(i-1)->>'answer')
      into points,other from generate_series(1,3) as i;
  end if;
  return jsonb_build_object('phase',phase,'code',r.code,'paired',r.guest is not null,
    'ready',u=any(r.ready),'count',cardinality(own),'opponent',cardinality(rival),
    'left',greatest(0,ceil(extract(epoch from r.deadline-clock_timestamp()))),
    'question',case when phase='playing' then (r.deck->cardinality(own))-'answer' end,
    'points',points,'other',other);
end $$;
revoke all on function public.sat_duel(text,text,integer,text) from public,anon;
grant execute on function public.sat_duel(text,text,integer,text) to authenticated;
