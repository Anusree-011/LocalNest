import { mockUsers } from '../data/mockUsers';
import { readStorage, removeStorage, writeStorage } from './storage';

const USERS_KEY = 'localnest_users_v1';
const SESSION_KEY = 'localnest_session_v1';

function loadUsers() {
  return readStorage(USERS_KEY, mockUsers);
}

function sanitizeUser(user) {
  if (!user) return null;
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

export function getCurrentUser() {
  return readStorage(SESSION_KEY, sanitizeUser(mockUsers[0]));
}

// POST /api/auth/login
export async function login({ email, password }) {
  const users = loadUsers();
  const normalized = email.trim().toLowerCase();
  const match = users.find(
    (u) => u.email.toLowerCase() === normalized || u.phone === email.trim()
  );

  if (!match || match.password !== password) {
    throw new Error('Invalid email/phone or password.');
  }

  const safeUser = sanitizeUser(match);
  writeStorage(SESSION_KEY, safeUser);
  return safeUser;
}

// POST /api/auth/register
export async function register({ name, phone, email, password, role = 'user', town = 'Kanhangad' }) {
  const users = loadUsers();
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error('An account with this email already exists.');
  }
  if (users.some((u) => u.phone === phone.trim())) {
    throw new Error('An account with this phone number already exists.');
  }

  const newUser = {
    _id: `u-${Date.now()}`,
    name: name.trim(),
    phone: phone.trim(),
    email: normalizedEmail,
    password,
    role,
    town,
  };

  writeStorage(USERS_KEY, [...users, newUser]);
  const safeUser = sanitizeUser(newUser);
  writeStorage(SESSION_KEY, safeUser);
  return safeUser;
}

export function logout() {
  removeStorage(SESSION_KEY);
}

// Helper for UI-only testing of different role views
export function switchDemoRole(role) {
  const users = loadUsers();
  const match = users.find((u) => u.role === role) || mockUsers[0];
  const safeUser = sanitizeUser(match);
  writeStorage(SESSION_KEY, safeUser);
  return safeUser;
}
