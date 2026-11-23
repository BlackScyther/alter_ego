import test from 'node:test';
import assert from 'node:assert/strict';
import { sqliteProbeIndicatesDb } from '../src/data/sqlite-probe.js';

const magic = new TextEncoder().encode('SQLite format 3\0');

test('HEAD of an octet-stream database counts even with an empty body', () => {
  assert.equal(
    sqliteProbeIndicatesDb({
      status: 200,
      contentType: 'application/octet-stream',
      body: new Uint8Array()
    }),
    true
  );
});

test('a compressed range that decodes to an empty body still counts as the database', () => {
  assert.equal(
    sqliteProbeIndicatesDb({
      status: 206,
      contentType: 'application/octet-stream',
      body: new Uint8Array()
    }),
    true
  );
});

test('magic bytes confirm a readable range body', () => {
  assert.equal(
    sqliteProbeIndicatesDb({
      status: 206,
      contentType: 'application/octet-stream',
      body: magic
    }),
    true
  );
});

test('an HTML fallback is not the database', () => {
  assert.equal(
    sqliteProbeIndicatesDb({
      status: 200,
      contentType: 'text/html',
      body: new Uint8Array()
    }),
    false
  );
});

test('a missing file is not the database', () => {
  assert.equal(
    sqliteProbeIndicatesDb({
      status: 404,
      contentType: 'application/octet-stream',
      body: new Uint8Array()
    }),
    false
  );
});

test('a short non-sqlite body is not accepted just because the type is octet-stream', () => {
  assert.equal(
    sqliteProbeIndicatesDb({
      status: 206,
      contentType: 'application/octet-stream',
      body: new TextEncoder().encode('not a database!!')
    }),
    false
  );
});
