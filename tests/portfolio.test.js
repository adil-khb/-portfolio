import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";

globalThis.window = {};
await import("../portfolio/public/legacy-projects.js");

test("Portfolio retains every original destination and ships all previews", async () => {
  const { projects, mats } = await import("../portfolio/src/work.js");
  assert.equal(mats.length, 11);
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const item of window.portfolioProjects) {
    assert.equal(
      projects.find((p) => p.slug === item.slug)?.url,
      item.externalHref,
    );
  }
  for (const project of projects) {
    for (const src of project.images) {
      assert.ok(
        existsSync(new URL("../portfolio/public/" + src, import.meta.url)),
        src,
      );
    }
  }
});

test("Motion studies are original deskmats and CISD links point to government PDFs", async () => {
  const { mats, categories, issues } = await import("../portfolio/src/work.js");
  assert.ok(categories.includes("Motion"));
  assert.deepEqual(
    mats.filter((p) => p.motion).map((p) => p.motion),
    ["Honey", "Delta", "Fuyu"],
  );
  assert.deepEqual(
    issues.map((i) => i.number),
    [2, 3],
  );
  for (const issue of issues) {
    const url = new URL(issue.url);
    assert.equal(url.origin, "https://cisd.govmu.org");
    assert.match(url.pathname, /^\/Documents\/Newsletter\/.+\.pdf$/);
    assert.ok(
      existsSync(
        new URL(
          "../portfolio/public/work/cisd-" + issue.number + ".png",
          import.meta.url,
        ),
      ),
    );
  }
});
