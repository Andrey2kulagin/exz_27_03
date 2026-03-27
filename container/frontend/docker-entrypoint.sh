#!/usr/bin/env sh
set -eu

export NOCODB_VIEW_URL="${NOCODB_VIEW_URL:-https://app.nocodb.com/nc/view/91d65ce8-0df3-4b93-868a-2f0eab0aae0e}"

envsubst '${NOCODB_VIEW_URL}' < /usr/share/nginx/html/config.template.js > /usr/share/nginx/html/config.js

exec nginx -g 'daemon off;'
