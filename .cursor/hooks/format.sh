#!/usr/bin/env bash
set -euo pipefail

INPUT="$(cat)"
FILE_PATH="$(printf '%s' "$INPUT" | node -e '
  const fs = require("fs");
  try {
    const data = JSON.parse(fs.readFileSync(0, "utf8"));
    if (typeof data.file_path === "string") process.stdout.write(data.file_path);
  } catch {}
')"

if [[ -n "$FILE_PATH" && -f "$FILE_PATH" ]]; then
  ./node_modules/.bin/prettier --write --ignore-unknown "$FILE_PATH" >/dev/null 2>&1 || true
fi

exit 0
