create table profiles (id uuid primary key references auth.users on delete cascade, username text not null, elo int not null default 1200, games int not null default 0);
create unique index on profiles (lower(username));
alter table profiles enable row level security;
create policy "public profiles" on profiles for select using (true);

create function new_profile() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.raw_user_meta_data->>'username','') !~ '^[A-Za-z0-9_]{3,16}$' then raise exception 'bad username'; end if;
  insert into profiles (id, username) values (new.id, new.raw_user_meta_data->>'username'); return new;
end $$;
create trigger on_signup after insert on auth.users for each row execute function new_profile();

create table results (gid text, uid uuid, white uuid, black uuid, score numeric, primary key (gid, uid));
create table rated (gid text primary key);
alter table results enable row level security;
alter table rated enable row level security;

-- Elo changes only when both players report the same result
create function report_result(p_gid text, p_white uuid, p_black uuid, p_score numeric) returns void
language plpgsql security definer set search_path = public as $$
declare rw int; rb int; d int;
begin
  if auth.uid() is null or auth.uid() not in (p_white, p_black) or p_white = p_black or p_score not in (0, 0.5, 1) then return; end if;
  insert into results values (p_gid, auth.uid(), p_white, p_black, p_score) on conflict do nothing;
  if (select count(*) from results where gid = p_gid and white = p_white and black = p_black and score = p_score) < 2 then return; end if;
  insert into rated values (p_gid) on conflict do nothing;
  if not found then return; end if;
  select elo into rw from profiles where id = p_white for update;
  select elo into rb from profiles where id = p_black for update;
  d := round(32 * (p_score - 1 / (1 + power(10, (rb - rw) / 400.0))));
  update profiles set elo = elo + d, games = games + 1 where id = p_white;
  update profiles set elo = elo - d, games = games + 1 where id = p_black;
end $$;
