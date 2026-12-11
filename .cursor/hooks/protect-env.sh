#!/usr/bin/env bash
set -euo pipefail

node -e '
  const fs = require("fs");
  const path = require("path");
  const raw = fs.readFileSync(0, "utf8");
  let filePath = "";
  try {
    const data = JSON.parse(raw);
    filePath = typeof data.file_path === "string" ? data.file_path : "";
  } catch {
    process.stdout.write(JSON.stringify({ permission: "allow" }));
    process.exit(0);
  }

  const base = path.basename(filePath).toLowerCase();
  const isEnv = base === ".env" || base.startsWith(".env.");
  const isExample = base === ".env.example" || base === ".env.sample" || base === ".env.template";

  if (isEnv && !isExample) {
    process.stdout.write(JSON.stringify({
      permission: "deny",
      user_message: "Чтение " + base + " заблокировано хуком protect-env. Используй .env.example."
    }));
  } else {
    process.stdout.write(JSON.stringify({ permission: "allow" }));
  }
'
