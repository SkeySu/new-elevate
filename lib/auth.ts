import { Role } from "@prisma/client";

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  role: Role;
}

const STORAGE_KEY = "auth_user";

export function setAuthUser(user: AuthUser) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }
}

export function getAuthUser(): AuthUser | null {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem(STORAGE_KEY);
    return user ? JSON.parse(user) : null;
  }
  return null;
}

export function clearAuthUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function mockLogin(email: string, password: string): AuthUser | null {
  // Mock users for testing
  const mockUsers: Record<string, AuthUser> = {
    "admin@elevate.com": {
      id: "admin-1",
      email: "admin@elevate.com",
      name: "Admin User",
      role: "ADMIN",
    },
    "agent@elevate.com": {
      id: "agent-1",
      email: "agent@elevate.com",
      name: "Juan Pérez",
      role: "AGENT",
    },
  };

  const user = mockUsers[email];
  if (user && password === "password123") {
    return user;
  }
  return null;
}
