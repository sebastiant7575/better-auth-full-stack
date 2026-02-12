#!/bin/bash
set -e

# Create shadow database for graphile-migrate dev mode
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE DATABASE appdb_shadow OWNER $POSTGRES_USER;
EOSQL
