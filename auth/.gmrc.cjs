module.exports = {
  connectionString:
    process.env.DATABASE_URL ||
    "postgres://appuser:apppass@localhost:5433/appdb",
  shadowConnectionString:
    process.env.SHADOW_DATABASE_URL ||
    "postgres://appuser:apppass@localhost:5433/appdb_shadow",
  rootConnectionString:
    process.env.ROOT_DATABASE_URL ||
    "postgres://appuser:apppass@localhost:5433/postgres",
  pgSettings: {
    search_path: "app_public,public",
  },
};
