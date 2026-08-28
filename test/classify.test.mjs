import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isAnalyzable } from '../src/core/classify.mjs';

test('recognizes supported extensions', async () => {
  assert.equal(await isAnalyzable('src/app.ts'), true);
});

test('recognizes another supported extension', async () => {
  assert.equal(await isAnalyzable('src/view.jsx'), true);
});

test('rejects unsupported extensions', async () => {
  assert.equal(await isAnalyzable('tools/report.py'), false);
});

test('rejects paths without an extension', async () => {
  assert.equal(await isAnalyzable('Makefile'), false);
});

test('matches extensions case-insensitively', async () => {
  assert.equal(await isAnalyzable('src/worker.MJS'), true);
});
