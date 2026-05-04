FROM postgres:16-alpine

COPY migrations/ /docker-entrypoint-initdb.d/migrations/
COPY seeds/ /docker-entrypoint-initdb.d/seeds/
