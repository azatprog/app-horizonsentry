#!/usr/bin/env bash
# One-time HTTPS setup. Run it after the domain's A record points at the
# droplet:
#   ./deploy/enable-https.sh you@example.com
# The email registers the Let's Encrypt account. Let's Encrypt no longer sends
# expiry emails (ended June 2025), so do not rely on it for warnings. Running this accepts
# the Let's Encrypt terms of service on your behalf. The certificate renews
# automatically (certbot installs a systemd timer).
set -euo pipefail

EMAIL="${1:?Usage: ./deploy/enable-https.sh <email for certificate notices>}"
HOST="${DEPLOY_HOST:-root@157.245.226.33}"
KEY="${DEPLOY_KEY:-$HOME/.ssh/horizonsentry-server}"
IP="${HOST#*@}"

for name in horizonsentry.com www.horizonsentry.com; do
  if ! dig +short A "$name" | grep -qx "$IP"; then
    echo "$name does not point at $IP yet. Wait for DNS and try again." >&2
    exit 1
  fi
done

ssh -i "$KEY" -o IdentitiesOnly=yes "$HOST" bash -s -- "$EMAIL" <<'REMOTE'
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
apt-get install -y -q certbot python3-certbot-nginx
certbot --nginx --non-interactive --agree-tos --redirect -m "$1" \
  -d horizonsentry.com -d www.horizonsentry.com
systemctl is-active certbot.timer
REMOTE

echo "HTTPS is on: https://horizonsentry.com/"
