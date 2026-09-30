/**
 * Secure password hashing and verification using the Web Cryptography API.
 * Uses SHA-256 with an organization salt to prevent plain-text storage.
 */

const DEFAULT_SALT = 'ingrain_helpdesk_auth_salt_2026';

export async function hashPassword(password: string, salt: string = DEFAULT_SALT): Promise<string> {
  const enc = new TextEncoder();
  const data = enc.encode(`${salt}:${password}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function verifyPassword(password: string, storedHash: string, salt: string = DEFAULT_SALT): Promise<boolean> {
  const computedHash = await hashPassword(password, salt);
  return computedHash === storedHash;
}
