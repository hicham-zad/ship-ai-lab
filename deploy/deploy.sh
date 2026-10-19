#!/usr/bin/env bash
# Deploy the working tree (tracked + untracked, minus .gitignore) to the VPS and rebuild the container.
set -euo pipefail
HOST=deploy@185.233.104.16
DIR=/opt/shipailab
cd "$(dirname "$0")/.."
git ls-files -co --exclude-standard -z | while IFS= read -r -d '' f; do [ -e "$f" ] && printf '%s\0' "$f"; done | COPYFILE_DISABLE=1 tar --null -T - -czf - \
  | ssh "$HOST" "rm -rf $DIR/web.new && mkdir -p $DIR/web.new && tar -xzf - -C $DIR/web.new 2>/dev/null; rm -rf $DIR/web && mv $DIR/web.new $DIR/web && cp $DIR/web/deploy/docker-compose.yml $DIR/docker-compose.yml"
ssh "$HOST" "cd $DIR && docker compose up -d --build && docker image prune -f >/dev/null"
