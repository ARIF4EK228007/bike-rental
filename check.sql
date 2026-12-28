SELECT table_name, count(*) AS columns
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name IN ('bike','category','client','tariff','rental','payment')
GROUP BY table_name ORDER BY table_name;

SELECT conrelid::regclass AS child, a.attname AS fk,
       confrelid::regclass AS parent, b.attname AS pk,
       CASE confdeltype WHEN 'r' THEN 'RESTRICT' ELSE confdeltype::text END AS on_delete
FROM pg_constraint c
JOIN pg_attribute a ON a.attrelid = conrelid AND a.attnum = conkey[1]
JOIN pg_attribute b ON b.attrelid = confrelid AND b.attnum = confkey[1]
WHERE contype = 'f' AND connamespace = 'public'::regnamespace
ORDER BY conrelid::regclass::text, fk;

SELECT conname, pg_get_constraintdef(oid) AS rule
FROM pg_constraint WHERE conrelid='public.payment'::regclass AND contype IN ('p','f');
