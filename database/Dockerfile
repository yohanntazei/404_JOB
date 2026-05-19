FROM postgres:16-alpine

COPY migrations/*.sql /docker-entrypoint-initdb.d/
COPY seeds/*.sql /docker-entrypoint-initdb.d/
