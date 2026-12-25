import fs from 'fs';
import path from 'path';

// Static import so webpack/Next.js bundles the JSON directly into the server
// bundle — this guarantees it's always available in production regardless of
// how the serverless runtime resolves process.cwd().
import bundledContent from '../../data/content.json';

const storePath = path.join(process.cwd(), 'src', 'data', 'content.json');

export function readStoreFile<T>() {
  if (process.env.NODE_ENV === 'production') {
    // Use the bundled-at-build-time copy. Netlify rebuilds on every merge, so
    // edits to the JSON are always up to date.
    return bundledContent as unknown as T;
  }

  // Development: read from disk so local edits to the JSON are reflected immediately
  // without restarting the dev server.
  if (!fs.existsSync(storePath)) return null;
  const raw = fs.readFileSync(storePath, 'utf8');
  return JSON.parse(raw) as T;
}
