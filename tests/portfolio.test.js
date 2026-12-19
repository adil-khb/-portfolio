import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';

test('Portfolio retains every original destination and ships all previews', async () => {
  globalThis.window = {};
  await import('../portfolio/public/legacy-projects.js');
  const {projects, mats} = await import('../portfolio/src/work.js');
  assert.equal(mats.length, 11);
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length);
  for (const item of window.portfolioProjects) {
    assert.equal(projects.find(p => p.slug === item.slug)?.url, item.externalHref);
  }
  for (const project of projects) {
    for (const src of project.images) {
      assert.ok(existsSync(new URL('../portfolio/public/' + src, import.meta.url)), src);
    }
  }
});
