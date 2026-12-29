function pageUrl(raw) {
  const s = String(raw ?? "").trim();
  if (!/^https?:\/\/[^/]/i.test(s) || /[\s\\\u0000-\u001f]/.test(s)) return "";
  try {
    const u = new URL(s);
    if (u.username || u.password || s.includes("#") || u.href.length >= 2048) return "";
    return u.href;
  } catch {
    return "";
  }
}
function calculate(agent, deny = "", allow = "", map = "") {
  const fail = (status) => ({ metric: "Check input", text: "", status });
  if (!["*", "Googlebot", "Bingbot"].includes(agent)) return fail("Choose a crawler.");
  const rules = (s) => [
    ...new Set(
      s
        .split(/\r?\n/)
        .map((x) => x.trim())
        .filter(Boolean),
    ),
  ];
  const blocked = rules(deny),
    allowed = rules(allow);
  if ([...blocked, ...allowed].some((p) => !/^\/[^\s#*$\u0000-\u001f]*$/.test(p)))
    return fail("Use plain paths beginning with /");
  if (allowed.some((p) => blocked.includes(p))) return fail("A path appears in both lists.");
  const sitemap = pageUrl(map);
  if (map.trim() && !sitemap) return fail("Check the sitemap URL.");
  const lines = [
    "User-agent: " + agent,
    ...blocked.map((p) => "Disallow: " + p),
    ...allowed.map((p) => "Allow: " + p),
  ];
  const n = lines.length - 1;
  if (!n) lines.push("Allow: /");
  if (sitemap) lines.push("", "Sitemap: " + sitemap);
  return {
    metric: agent === "*" ? "All crawlers" : agent,
    text: lines.join("\n"),
    status: blocked.includes("/")
      ? "Review carefully · Root disallowed"
      : n
        ? n + " path rules · " + agent
        : "All paths allowed · " + agent,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
