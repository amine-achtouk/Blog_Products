const STORAGE_KEY = "blog_products_users";

export const DEFAULT_USERS = [
  {
    id: "1",
    name: "Admin Demo",
    email: "admin@example.com",
    password: "admin",
    role: "admin",
  },
  {
    id: "2",
    name: "User Demo",
    email: "user@example.com",
    password: "password123",
    role: "user",
  },
];

export function getStoredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_USERS;
  }
}

export function saveStoredUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}