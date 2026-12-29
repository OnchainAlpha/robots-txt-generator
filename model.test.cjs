const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("*", "/drafts/").text.includes("Disallow: /drafts/"), true));
test("invalid path", () => assert.equal(calculate("*", "missing-slash").text, ""));
test("conflicting group", () => assert.equal(calculate("*", "/a", "/a").text, ""));
test("root warning", () => assert.match(calculate("*", "/").status, /Root disallowed/));
test("empty paths allow", () => assert.match(calculate("*").text, /Allow: \//));
test("sitemap on new line is rejected", () =>
  assert.equal(calculate("*", "", "", "https://a.example/\nBad").text, ""));
