#!/usr/bin/env bash
# One-time server setup for a fresh Ubuntu droplet. Run from your Mac:
#   ./deploy/setup-server.sh
# It installs nginx, opens the firewall for SSH and web traffic, and
# installs the site config. Safe to run again.
set -euo pipefail

HOST="${DEPLOY_HOST:-root@157.245.226.33}"
HERE="$(cd "$(dirname "$0")" && pwd)"
KEY="${DEPLOY_KEY:-$HOME/.ssh/horizonsentry-server}"
SSH_OPTS=(-i "$KEY" -o IdentitiesOnly=yes)

scp "${SSH_OPTS[@]}" "$HERE/nginx.conf" "$HOST:/tmp/horizonsentry.nginx.conf"

ssh "${SSH_OPTS[@]}" "$HOST" 'bash -s' <<'REMOTE'
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -y -q nginx rsync ufw

mkdir -p /var/www/horizonsentry
mv /tmp/horizonsentry.nginx.conf /etc/nginx/sites-available/horizonsentry
ln -sfn /etc/nginx/sites-available/horizonsentry /etc/nginx/sites-enabled/horizonsentry
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable --now nginx
systemctl reload nginx

# Installing the config above replaced the HTTPS settings certbot had added.
# If a certificate already exists, put them back (this does not issue a new one).
if [ -d /etc/letsencrypt/live/horizonsentry.com ]; then
  certbot --nginx --non-interactive --reinstall --redirect \
    -d horizonsentry.com -d www.horizonsentry.com
fi

ufw allow OpenSSH
ufw allow "Nginx Full"
ufw --force enable
ufw status
REMOTE

echo "Server ready. Now run ./deploy/deploy.sh"
