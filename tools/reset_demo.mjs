// Removes live demo sign-ups (users created through the app) and everything tied to them:
// their listings, requirements, likes, matches, chat messages, swap codes and uploaded photos.
// Seeded homes and users stay. Run with the backend stopped or running; SQLite handles both.
import fs from 'fs';
import path from 'path';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(path.resolve('server', 'database.sqlite'));
const live = db.prepare("SELECT id FROM users WHERE is_live = 1 AND id LIKE 'user-live-%'").all().map(r => r.id);
const props = live.length ? db.prepare(`SELECT id, photos_json FROM properties WHERE user_id IN (${live.map(() => '?').join(',')})`).all(...live) : [];
const swaps = live.length ? db.prepare(`SELECT id FROM swaps WHERE user_a_id IN (${live.map(() => '?').join(',')}) OR user_b_id IN (${live.map(() => '?').join(',')})`).all(...live, ...live).map(r => r.id) : [];

const inList = (n) => Array(n).fill('?').join(',');
if (swaps.length) {
  db.prepare(`DELETE FROM messages WHERE swap_id IN (${inList(swaps.length)})`).run(...swaps);
  db.prepare(`DELETE FROM swap_otps WHERE swap_id IN (${inList(swaps.length)})`).run(...swaps);
  db.prepare(`DELETE FROM swaps WHERE id IN (${inList(swaps.length)})`).run(...swaps);
}
if (live.length) {
  db.prepare(`DELETE FROM likes WHERE user_id IN (${inList(live.length)})`).run(...live);
  if (props.length) db.prepare(`DELETE FROM likes WHERE property_id IN (${inList(props.length)})`).run(...props.map(p => p.id));
  db.prepare(`DELETE FROM preferences WHERE user_id IN (${inList(live.length)})`).run(...live);
  db.prepare(`DELETE FROM properties WHERE user_id IN (${inList(live.length)})`).run(...live);
  db.prepare(`DELETE FROM users WHERE id IN (${inList(live.length)})`).run(...live);
  try {
    db.prepare(`DELETE FROM share_joins WHERE user_id IN (${inList(live.length)})`).run(...live);
    db.prepare(`DELETE FROM share_links WHERE user_id IN (${inList(live.length)})`).run(...live);
  } catch { /* share tables not created yet */ }
}
// The NoBroker SSO demo account (user-current-001) keeps its seeded listing: make it visible again
db.prepare("UPDATE properties SET status = 'active' WHERE user_id NOT LIKE 'user-live-%'").run();

let removedFiles = 0;
for (const p of props) {
  for (const url of JSON.parse(p.photos_json || '[]')) {
    if (typeof url === 'string' && url.startsWith('/uploads/')) {
      const file = path.resolve('server', 'uploads', path.basename(url));
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
        removedFiles++;
      }
    }
  }
}
console.log(`Removed ${live.length} live users, ${props.length} listings, ${swaps.length} matches, ${removedFiles} photos.`);
