export function status(version, startedAt, now = Date.now()) {
  return { version, uptime: Math.floor((now - startedAt) / 1000) };
}
