import zlib from 'node:zlib';

export type CompressedRequestBody = {
  body: Buffer<ArrayBuffer>;
  encoding: 'zstd' | 'gzip';
};

/**
 * Compresses a serialized request body with zstd when the runtime provides `zlib.zstdCompressSync`
 * (Node.js >= 22.15.0 / 23.8.0), falling back to gzip on older Node 22 releases or other runtimes.
 */
export function compressRequestBody(body: string): CompressedRequestBody {
  // Read zstdCompressSync from the default export because a named import of a missing export fails
  // to link on Node 22.12–22.14, and use single-shot compression at libzstd's default level 3 so
  // the frame carries its exact content size and keeps the server's decoding window small
  if (typeof zlib.zstdCompressSync === 'function') {
    return {
      body: zlib.zstdCompressSync(body),
      encoding: 'zstd',
    };
  }
  return {
    body: zlib.gzipSync(body),
    encoding: 'gzip',
  };
}
