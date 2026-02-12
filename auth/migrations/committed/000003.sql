--! Previous: sha1:ce6fac73648d19ae210e820d8f357ebe7310175e
--! Hash: sha1:3d81b706f09f904667cbe715cf124fab829ab050

-- Non-superuser role for PostGraphile transactions (superusers bypass RLS)
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'app_visitor') THEN
    CREATE ROLE app_visitor;
  END IF;
END
$$;

GRANT USAGE ON SCHEMA app_public TO app_visitor;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA app_public TO app_visitor;
ALTER DEFAULT PRIVILEGES IN SCHEMA app_public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_visitor;
