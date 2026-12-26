// Starts the built site and opens every page that does not need parameters.
// Run "npm run build" first.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createServer } from "node:net";
import { after, before, test } from "node:test";
import assert from "node:assert/strict";

const files = JSON.parse(readFileSync(".next/app-path-routes-manifest.json", "utf8"));
const pages = [
  ...new Set(
    Object.entries(files)
      .filter(([file, route]) => file.endsWith("/page") && !route.includes("[") && !route.startsWith("/_"))
      .map(([, route]) => route),
  ),
];

let server;
let base;

before(async () => {
  const port = await new Promise((resolve) => {
    const probe = createServer().listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
  base = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    stdio: "ignore",
  });
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(base, { redirect: "manual" });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error("The site did not start");
});

after(() => server?.kill());

test("the site has a home page", () => {
  assert.ok(pages.includes("/"));
});

for (const page of pages) {
  test(`${page} opens`, async () => {
    const response = await fetch(base + page, { redirect: "manual" });
    assert.ok(response.status < 400, `status ${response.status}`);
    if (response.status === 200) assert.match(await response.text(), /<title>[^<]+<\/title>/);
  });
}

test("an unknown page gives 404", async () => {
  const response = await fetch(`${base}/this-page-does-not-exist`);
  assert.equal(response.status, 404);
});
