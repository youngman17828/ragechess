create table reports (id bigint generated always as identity primary key, created_at timestamptz default now(), reporter text, reported text, reason text, log text);
alter table reports enable row level security;
create policy "anyone can report" on reports for insert to anon with check (length(log) <= 2000);
