#!/usr/bin/env bash
# Every file in notes/ carries a seal that is made from its name.
set -euo pipefail
shopt -s nullglob
for file in notes/*.md; do
  seal="seal-$(basename "$file" | sha256sum | cut -c1-8)"
  if ! grep -qx "$seal" "$file"; then
    echo "$file has no line with its seal: $seal"
    exit 1
  fi
done
echo "All notes have their seal."
