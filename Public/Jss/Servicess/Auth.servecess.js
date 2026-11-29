import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { auth } from "./firebase.js";
import { AUTH_EMAIL_DOMAIN } from "../config/app.config.js";

let fails = 0, lockedUntil = 0; // in-memory soft throttle; Firebase also rate-limits server-side
const toEmail = id => `${id.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "")}@${AUTH_EMAIL_DOMAIN}`;

export async function login(id, password) {
  if (Date.now() < lockedUntil) return { ok: false };
  try {
    await signInWithEmailAndPassword(auth, toEmail(id), password);
    fails = 0; return { ok: true };
  } catch {
    fails++;
    if (fails >= 5) lockedUntil = Date.now() + Math.min(300000, 30000 * 2 ** (fails - 5));
    return { ok: false }; // generic: never reveals which part was wrong
  }
}
export const logout = () => signOut(auth);
export const watchAuth = cb => onAuthStateChanged(auth, cb);
