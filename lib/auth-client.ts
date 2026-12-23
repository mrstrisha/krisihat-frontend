import { createAuthClient } from "better-auth/react";
import { API_BASE, getAuthToken, setAuthToken } from "./api";

export const authClient = createAuthClient({
  baseURL: API_BASE,
  fetchOptions: {
    credentials: "include",
  },
});

export const { signIn, signUp, signOut, useSession, getSession } = authClient;

export type AppUser = {
  id?: string;
  name: string;
  email: string;
  image?: string | null;
  role: "user" | "operator" | "admin";
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
  isVerified?: boolean;
};

// Challenge 2: exchange the BetterAuth session cookie for a short-lived JWT
// used by the role-protected Express APIs.
export async function exchangeAuthToken(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/auth-token/jwt`, {
    method: "POST",
    credentials: "include",
    cache: "no-store",
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.token) {
    setAuthToken("");
    throw new Error(json.message || "Could not create session token");
  }
  setAuthToken(json.token);
  return json.token as string;
}

export function clearAuthToken() {
  setAuthToken("");
}

export function hasAuthToken() {
  return Boolean(getAuthToken());
}
