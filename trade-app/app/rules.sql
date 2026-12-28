ALTER TABLE category ADD CHECK (category_id > 0 AND btrim(name) <> '');
ALTER TABLE bike ADD CHECK (bike_id > 0 AND btrim(asset_no) <> '' AND btrim(model) <> '');
ALTER TABLE client ADD CHECK (client_id > 0 AND btrim(full_name) <> '' AND phone ~ '^[+][0-9]{7,15}$');
ALTER TABLE tariff ADD CHECK (tariff_id > 0 AND valid_to > valid_from),
  ADD CHECK (hour_rate > 0 AND hour_rate <> 'NaN' AND btrim(name) <> '');
ALTER TABLE payment ADD CHECK (method IN ('card','cash') AND amount > 0 AND amount <> 'NaN');
ALTER TABLE rental ADD CHECK (rental_id > 0 AND returned_at > issued_at),
  ADD CONSTRAINT rental_no_overlap EXCLUDE USING gist (
    int4range(bike_id, bike_id, '[]') WITH &&,
    tstzrange(issued_at, returned_at, '[)') WITH &&
  );

CREATE VIEW bill AS
SELECT r.rental_id, r.returned_at,
       ceil(extract(epoch FROM r.returned_at - r.issued_at) / 3600)
       * t.hour_rate AS due
FROM rental r JOIN tariff t USING (tariff_id)
WHERE r.returned_at IS NOT NULL;

CREATE FUNCTION check_issue() RETURNS trigger LANGUAGE plpgsql
SET search_path = pg_catalog, public AS $$
BEGIN
  IF TG_OP = 'UPDATE' AND
    (OLD.returned_at IS NOT NULL OR
     (NEW.rental_id, NEW.bike_id, NEW.client_id, NEW.tariff_id, NEW.issued_at)
     IS DISTINCT FROM
     (OLD.rental_id, OLD.bike_id, OLD.client_id, OLD.tariff_id, OLD.issued_at))
  THEN RAISE EXCEPTION 'Only return is allowed'; END IF;
  IF TG_OP = 'INSERT' THEN
    PERFORM 1 FROM bike WHERE bike_id=NEW.bike_id AND is_ok FOR SHARE;
    IF NOT FOUND THEN RAISE EXCEPTION 'Bike unavailable'; END IF;
    PERFORM 1 FROM tariff WHERE tariff_id=NEW.tariff_id
      AND valid_from <= NEW.issued_at
      AND (valid_to IS NULL OR NEW.issued_at < valid_to) FOR SHARE;
    IF NOT FOUND THEN RAISE EXCEPTION 'Tariff unavailable'; END IF;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER validate_issue BEFORE INSERT OR UPDATE ON rental
FOR EACH ROW EXECUTE FUNCTION check_issue();

CREATE FUNCTION check_pay() RETURNS trigger LANGUAGE plpgsql
SET search_path = pg_catalog, public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM bill WHERE rental_id = NEW.rental_id
    AND returned_at <= NEW.paid_at AND due = NEW.amount)
  THEN RAISE EXCEPTION 'Check return time and amount'; END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER validate_pay BEFORE INSERT OR UPDATE ON payment
FOR EACH ROW EXECUTE FUNCTION check_pay();

CREATE FUNCTION protect_rate() RETURNS trigger LANGUAGE plpgsql
SET search_path = pg_catalog, public AS $$
BEGIN
  IF NEW.hour_rate <> OLD.hour_rate OR NEW.valid_from <> OLD.valid_from
     OR EXISTS (SELECT 1 FROM rental WHERE tariff_id = OLD.tariff_id
                AND issued_at >= NEW.valid_to)
  THEN RAISE EXCEPTION 'Create a new tariff version'; END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER keep_rate BEFORE UPDATE ON tariff
FOR EACH ROW EXECUTE FUNCTION protect_rate();
