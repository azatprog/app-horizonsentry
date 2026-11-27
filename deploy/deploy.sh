#!/usr/bin/env bash
# Build the static site locally and upload it to the droplet:
#   ./deploy/deploy.sh
# The build runs on your Mac because the 512 MB droplet is too small for it.
set -euo pipefail

HOST="${DEPLOY_HOST:-root@157.245.226.33}"
KEY="${DEPLOY_KEY:-$HOME/.ssh/horizonsentry-server}"
cd "$(dirname "$0")/.."

npm ci
npm run build

# --delete removes files on the server that are no longer in the build.
rsync -az --delete -e "ssh -i $KEY -o IdentitiesOnly=yes" out/ "$HOST:/var/www/horizonsentry/"

echo "Deployed to http://${HOST#*@}/"
