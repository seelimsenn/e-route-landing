import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const scrypt = promisify(scryptCallback);
const adminEmails = new Set(['mecelik1905@gmail.com', 'selim.senn0@gmail.com']);
const usersPath = () => process.env.ADMIN_USERS_PATH || path.join(process.cwd(), 'data', 'admin-users.json');
const sessionSecret = () => process.env.ADMIN_SESSION_SECRET || '';
const initialPassword = () => process.env.ADMIN_INITIAL_PASSWORD || '';

type AdminUser = { email: string; passwordHash: string };
type Session = { email: string; expires: number };

export function isAllowedAdmin(email: string) { return adminEmails.has(email.trim().toLowerCase()); }
export function isAdminConfigured() { return Boolean(sessionSecret() && initialPassword()); }

async function passwordHash(password: string, salt = randomBytes(16).toString('hex')) {
  const key = await scrypt(password, salt, 64) as Buffer;
  return `${salt}:${key.toString('hex')}`;
}
async function passwordMatches(password: string, encoded: string) {
  const [salt, hash] = encoded.split(':');
  if (!salt || !hash) return false;
  const actual = Buffer.from((await scrypt(password, salt, 64) as Buffer).toString('hex'), 'hex');
  const expected = Buffer.from(hash, 'hex');
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
async function users(): Promise<AdminUser[]> {
  try { return JSON.parse(await fs.readFile(usersPath(), 'utf8')) as AdminUser[]; }
  catch {
    if (!isAdminConfigured()) return [];
    const seeded = await Promise.all(Array.from(adminEmails).map(async email => ({ email, passwordHash: await passwordHash(initialPassword()) })));
    await fs.mkdir(path.dirname(usersPath()), { recursive: true });
    await fs.writeFile(usersPath(), JSON.stringify(seeded, null, 2), { mode: 0o600 });
    return seeded;
  }
}
export async function authenticate(email: string, password: string) {
  if (!isAllowedAdmin(email) || !isAdminConfigured()) return false;
  const user = (await users()).find(item => item.email === email.trim().toLowerCase());
  return Boolean(user && await passwordMatches(password, user.passwordHash));
}
export async function changePassword(email: string, currentPassword: string, newPassword: string) {
  if (!await authenticate(email, currentPassword)) return false;
  const all = await users(); const index = all.findIndex(item => item.email === email);
  if (index < 0) return false;
  all[index] = { email, passwordHash: await passwordHash(newPassword) };
  await fs.writeFile(usersPath(), JSON.stringify(all, null, 2), { mode: 0o600 });
  return true;
}
export function signSession(email: string) {
  const payload: Session = { email, expires: Date.now() + 1000 * 60 * 60 * 12 };
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = createHmac('sha256', sessionSecret()).update(data).digest('base64url');
  return `${data}.${signature}`;
}
export function readSession(token?: string): Session | null {
  if (!token || !sessionSecret()) return null;
  const [data, signature] = token.split('.');
  const expected = createHmac('sha256', sessionSecret()).update(data).digest('base64url');
  if (!data || !signature || signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try { const session = JSON.parse(Buffer.from(data, 'base64url').toString('utf8')) as Session; return session.expires > Date.now() && isAllowedAdmin(session.email) ? session : null; } catch { return null; }
}
