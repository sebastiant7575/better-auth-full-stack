--! Previous: sha1:8657bde7bcccfcbf9712ba7c20897b4007dc7c7f
--! Hash: sha1:ce6fac73648d19ae210e820d8f357ebe7310175e

CREATE INDEX note_created_at_idx ON app_public.note (created_at DESC);
