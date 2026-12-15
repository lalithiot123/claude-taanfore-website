// Next.js "standalone" output does not include /public or /.next/static.
// Copy them so `node .next/standalone/server.js` serves a complete site.
import { cpSync, existsSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const sa = `${root}.next/standalone`;
if (existsSync(sa)) {
  cpSync(`${root}public`, `${sa}/public`, { recursive: true });
  cpSync(`${root}.next/static`, `${sa}/.next/static`, { recursive: true });
  console.log('postbuild: copied public + .next/static into standalone');
}
