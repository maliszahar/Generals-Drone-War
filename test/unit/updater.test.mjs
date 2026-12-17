import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../../Generals-3D-RTS-Windows/app/assets/updater.js'; // sets globalThis.GeneralsUpdater

const upd = globalThis.GeneralsUpdater;
assert.ok(upd, 'updater global should be defined');

test('compareVersions orders semver', () => {
  assert.equal(upd.compareVersions('1.0.0', '1.0.0'), 0);
  assert.equal(upd.compareVersions('1.0.1', '1.0.0'), 1);
  assert.equal(upd.compareVersions('1.2.0', '1.1.9'), 1);
  assert.equal(upd.compareVersions('2.0.0', '1.9.9'), 1);
  assert.equal(upd.compareVersions('1.0.0', '1.0.1'), -1);
});

test('leading v is tolerated', () => {
  assert.equal(upd.compareVersions('v1.2.3', '1.2.3'), 0);
});

test('pre-release is older than release', () => {
  assert.equal(upd.compareVersions('1.1.0-beta', '1.1.0'), -1);
});

test('invalid versions yield NaN / false', () => {
  assert.ok(Number.isNaN(upd.compareVersions('abc', '1.0.0')));
  assert.equal(upd.isNewer('abc', '1.0.0'), false);
});

test('isNewer detects upgrade and equality', () => {
  assert.equal(upd.isNewer('1.0.1', '1.0.0'), true);
  assert.equal(upd.isNewer('1.0.0', '1.0.1'), false);
  assert.equal(upd.isNewer('1.0.0', '1.0.0'), false);
});
