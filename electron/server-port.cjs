'use strict';

const fs = require('node:fs');
const path = require('node:path');

const BASE_PORT = 48512;
const PORT_RANGE = 32;
const PORT_FILE = 'embedded-server-port.txt';

function portFile(userDataDir) {
  return path.join(userDataDir, PORT_FILE);
}

function getPortCandidates(userDataDir) {
  let saved = 0;
  try {
    const value = Number(fs.readFileSync(portFile(userDataDir), 'utf8').trim());
    if (Number.isInteger(value) && value >= 1024 && value <= 65535) saved = value;
  } catch { /* first run: use the default stable port */ }
  const candidates = saved ? [saved] : [];
  for (let port = BASE_PORT; port < BASE_PORT + PORT_RANGE; port++) {
    if (!candidates.includes(port)) candidates.push(port);
  }
  return candidates;
}

function savePort(userDataDir, port) {
  if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new TypeError('Invalid embedded server port');
  fs.mkdirSync(userDataDir, { recursive: true });
  fs.writeFileSync(portFile(userDataDir), String(port), 'utf8');
}

module.exports = { BASE_PORT, PORT_RANGE, getPortCandidates, savePort };
