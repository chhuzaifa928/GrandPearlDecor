-- Storage bucket for decor photos and CMS/hero images.
-- Run after schema.sql.

insert into storage.buckets (id, name, public)
values ('decor-images', 'decor-images', true)
on conflict (id) do nothing;

create policy "public read decor-images"
  on storage.objects for select
  using (bucket_id = 'decor-images');

create policy "admin write decor-images"
  on storage.objects for insert
  with check (bucket_id = 'decor-images' and is_admin());

create policy "admin update decor-images"
  on storage.objects for update
  using (bucket_id = 'decor-images' and is_admin());

create policy "admin delete decor-images"
  on storage.objects for delete
  using (bucket_id = 'decor-images' and is_admin());
