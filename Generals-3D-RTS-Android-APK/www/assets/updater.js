/**
 * Pure version-check helpers for the in-game updater.
 * Loaded as a classic script (sets window.GeneralsUpdater) and also usable in
 * Node tests (module.exports). No DOM or network dependencies.
 */
(function (root) {
  function parseVersion(v) {
    if (typeof v !== 'string') return null;
    const m = v.trim().match(/^v?(\d+)\.(\d+)\.(\d+)(?:[-+.](.+))?$/);
    if (!m) return null;
    return { major: +m[1], minor: +m[2], patch: +m[3], pre: m[4] || null };
  }

  function cmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }

  // Returns -1 / 0 / 1 (or NaN if either version is unparseable).
  function compareVersions(a, b) {
    const pa = parseVersion(a), pb = parseVersion(b);
    if (!pa || !pb) return NaN;
    if (pa.major !== pb.major) return cmp(pa.major, pb.major);
    if (pa.minor !== pb.minor) return cmp(pa.minor, pb.minor);
    if (pa.patch !== pb.patch) return cmp(pa.patch, pb.patch);
    // A pre-release (suffix) is older than a regular release of the same numbers.
    if (pa.pre && !pb.pre) return -1;
    if (!pa.pre && pb.pre) return 1;
    if (pa.pre && pb.pre) return cmp(pa.pre, pb.pre);
    return 0;
  }

  // True when `remote` is strictly newer than `current`.
  function isNewer(remote, current) {
    const r = compareVersions(remote, current);
    return typeof r === 'number' && !isNaN(r) && r > 0;
  }

  const api = { parseVersion, compareVersions, isNewer };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.GeneralsUpdater = api;
})(typeof window !== 'undefined' ? window : globalThis);
