const SQLITE_MAGIC = 'SQLite format 3';

/**
 * Decide whether a probe of /data/alter_ego.db is the real database.
 * A reverse proxy can zstd-compress a Range response. The browser then
 * decompresses that 16-byte slice into an empty buffer, so a magic-byte
 * check alone reports "not a database" and the editor stays on sample data.
 *
 * @param {{ status?: number, contentType?: string, body?: Uint8Array | ArrayBuffer }} probe
 * @returns {boolean}
 */
export function sqliteProbeIndicatesDb(probe) {
  const status = Number(probe?.status ?? 0);
  if (status !== 200 && status !== 206) return false;
  const type = String(probe?.contentType ?? '').toLowerCase();
  if (type.includes('text/html')) return false;

  const bytes =
    probe?.body instanceof Uint8Array
      ? probe.body
      : new Uint8Array(probe?.body ?? new ArrayBuffer(0));
  if (bytes.byteLength >= 15) {
    return new TextDecoder().decode(bytes.subarray(0, 15)) === SQLITE_MAGIC;
  }
  return type.includes('octet-stream') || type.includes('sqlite');
}
