#!/bin/sh
set -eu

encode() {
  printf '%s' "$1" | base64 | tr -d '\n'
}

cat > /usr/share/nginx/html/runtime-config.js <<EOF
window.__APP_CONFIG__ = {
  VITE_SUPABASE_URL: atob("$(encode "${VITE_SUPABASE_URL:-}")"),
  VITE_SUPABASE_ANON_KEY: atob("$(encode "${VITE_SUPABASE_ANON_KEY:-}")"),
  VITE_API_URL: atob("$(encode "${VITE_API_URL:-}")")
};
EOF
