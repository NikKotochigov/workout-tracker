#!/usr/bin/env bash
set -euo pipefail

node -e '
  const fs = require("fs");
  const raw = fs.readFileSync(0, "utf8");
  let cmd = "";
  try {
    const data = JSON.parse(raw);
    cmd = typeof data.command === "string" ? data.command : "";
  } catch {
    process.stdout.write(JSON.stringify({ permission: "allow" }));
    process.exit(0);
  }

  const dangerous = [
    /\bgit\s+push\b[^\n]*(--force|-f\b)/i,
    /\bgit\s+reset\s+--hard\b/i,
    /\brm\s+-[a-zA-Z]*r[a-zA-Z]*f\b/,
    /\brm\s+-[a-zA-Z]*f[a-zA-Z]*r\b/
  ];

  if (dangerous.some((re) => re.test(cmd))) {
    process.stdout.write(JSON.stringify({
      permission: "deny",
      user_message: "Команда заблокирована хуком block-dangerous: " + cmd,
      agent_message: "Эта команда заблокирована проектным хуком (.cursor/hooks/block-dangerous.sh). Используй безопасную альтернативу или попроси пользователя выполнить её вручную."
    }));
  } else {
    process.stdout.write(JSON.stringify({ permission: "allow" }));
  }
'
