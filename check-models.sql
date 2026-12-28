-- ЛР9. Проверка структуры моделей в PostgreSQL
SELECT table_name, count(*) AS columns,
       count(*) FILTER (WHERE is_nullable='YES') AS nullable
FROM information_schema.columns
WHERE table_schema='public' AND table_name IN
  ('category','bike','client','tariff','rental','payment')
GROUP BY table_name ORDER BY table_name;

SELECT column_name, data_type, character_maximum_length AS max_length,
       is_nullable
FROM information_schema.columns
WHERE table_schema='public' AND table_name='category'
ORDER BY ordinal_position;

SELECT conname, pg_get_constraintdef(oid) AS definition
FROM pg_constraint WHERE conrelid='public.category'::regclass
AND contype IN ('p','u') ORDER BY conname;
