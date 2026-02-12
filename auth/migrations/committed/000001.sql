--! Previous: -
--! Hash: sha1:8657bde7bcccfcbf9712ba7c20897b4007dc7c7f

-- BetterAuth tables (public schema)
CREATE TABLE IF NOT EXISTS "user" (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  "emailVerified" BOOLEAN NOT NULL DEFAULT false,
  image TEXT,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "session" (
  id TEXT PRIMARY KEY,
  "expiresAt" TIMESTAMP NOT NULL,
  token TEXT NOT NULL UNIQUE,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "ipAddress" TEXT,
  "userAgent" TEXT,
  "userId" TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "account" (
  id TEXT PRIMARY KEY,
  "accountId" TEXT NOT NULL,
  "providerId" TEXT NOT NULL,
  "userId" TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  "accessToken" TEXT,
  "refreshToken" TEXT,
  "idToken" TEXT,
  "accessTokenExpiresAt" TIMESTAMP,
  "refreshTokenExpiresAt" TIMESTAMP,
  scope TEXT,
  password TEXT,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "verification" (
  id TEXT PRIMARY KEY,
  identifier TEXT NOT NULL,
  value TEXT NOT NULL,
  "expiresAt" TIMESTAMP NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "jwks" (
  id TEXT PRIMARY KEY,
  "publicKey" TEXT NOT NULL,
  "privateKey" TEXT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- App tables (app_public schema, exposed via PostGraphile)
CREATE SCHEMA IF NOT EXISTS app_public;

CREATE TABLE app_public.note (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  user_id text NOT NULL REFERENCES public."user"(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Auto-set user_id from session setting, hide from GraphQL mutations
COMMENT ON COLUMN app_public.note.user_id IS E'@omit create,update';
ALTER TABLE app_public.note ALTER COLUMN user_id SET DEFAULT current_setting('user.id', true);

-- Row-level security
ALTER TABLE app_public.note ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_public.note FORCE ROW LEVEL SECURITY;

CREATE POLICY select_own ON app_public.note FOR SELECT
  USING (user_id = current_setting('user.id', true));

CREATE POLICY insert_own ON app_public.note FOR INSERT
  WITH CHECK (user_id = current_setting('user.id', true));

CREATE POLICY update_own ON app_public.note FOR UPDATE
  USING (user_id = current_setting('user.id', true));

CREATE POLICY delete_own ON app_public.note FOR DELETE
  USING (user_id = current_setting('user.id', true));

-- Auto-update updated_at on changes
CREATE OR REPLACE FUNCTION app_public.set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER note_updated_at
  BEFORE UPDATE ON app_public.note
  FOR EACH ROW
  EXECUTE FUNCTION app_public.set_updated_at();
