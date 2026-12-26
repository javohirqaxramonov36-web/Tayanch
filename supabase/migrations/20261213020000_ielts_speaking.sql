-- No audio or transcripts in storage. Same locked budget as Writing, separate opt-in quota.
alter table private.ai_settings add column if not exists speaking_daily integer not null default 0 check (speaking_daily between 0 and 100);
alter table private.ai_usage drop constraint if exists ai_usage_feature_check;
alter table private.ai_usage add constraint ai_usage_feature_check check (feature in ('sat_tutor','ielts_writing','ielts_speaking'));

create or replace function public.speaking_begin(p_user uuid,p_bytes integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  s private.ai_settings;
  m date := private.ai_month();
  cost numeric;
  usage_id bigint;
begin
  if p_user is null or p_bytes is null or p_bytes not between 1 and 16000 then raise exception 'invalid_request'; end if;
  select * into s from private.ai_settings where id for update;
  if not found or not private.ai_configured(s) or s.speaking_daily=0 then
    return '{"error":"ai_paused"}';
  end if;
  if exists(select 1 from private.ai_usage where user_id=p_user and created_at>now()-make_interval(secs=>s.min_interval_seconds))
    then return '{"error":"rate_limited"}'; end if;
  if (select count(*) from private.ai_usage where feature='ielts_speaking' and user_id=p_user
      and created_at >= (private.today_tashkent()::timestamp at time zone 'Asia/Tashkent'))>=s.speaking_daily
    then return '{"error":"quota_exceeded"}'; end if;
  cost:=ceil((p_bytes+512)*s.price_input_per_mtok + 500*s.price_output_per_mtok)/1000000;
  if (select coalesce(sum(coalesce(cost_usd,reserved_usd)),0) from private.ai_usage where month=m)+cost>s.monthly_budget_usd
    then return '{"error":"ai_paused"}'; end if;
  insert into private.ai_usage(user_id,month,status,model,price_in,price_out,reserved_usd,feature)
    values(p_user,m,'reserved',s.model,s.price_input_per_mtok,s.price_output_per_mtok,cost,'ielts_speaking')
    returning id into usage_id;
  return jsonb_build_object('id',usage_id,'model',s.model);
end $$;
create or replace function public.speaking_finish(p_user uuid,p_id bigint,p_input integer,p_output integer,p_ok boolean)
returns boolean language plpgsql security definer set search_path='' as $$
begin
  update private.ai_usage set status=case when p_ok then 'done' else 'failed' end,
    calls=1,input_tokens=p_input,output_tokens=p_output,settled_at=now(),
    cost_usd=case when p_input+p_output>0 then round((p_input*price_in+p_output*price_out)/1000000,6) else reserved_usd end
    where id=p_id and user_id=p_user and feature='ielts_speaking' and status='reserved';
  return found;
end $$;
revoke all on function public.speaking_begin(uuid,integer),public.speaking_finish(uuid,bigint,integer,integer,boolean) from public,anon,authenticated;
grant execute on function public.speaking_begin(uuid,integer),public.speaking_finish(uuid,bigint,integer,integer,boolean) to service_role;
