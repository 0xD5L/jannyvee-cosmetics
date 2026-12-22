import type { AdminSession, SignInInput } from "../../types/auth";
import type { Unsubscribe } from "../../types/common";
import type { AuthRepository } from "../interfaces";
import {
  MOCK_STORAGE_KEYS,
  readMockJson,
  removeMockKey,
  subscribeMockKey,
  writeMockJson,
} from "./storage";

function readSession(): AdminSession | null {
  return readMockJson<AdminSession | null>(MOCK_STORAGE_KEYS.session, null);
}

/**
 * DEMO ONLY authentication adapter for Phase 1 mock mode.
 * Provides NO real security or access control. Replaced by Firebase Auth in Phase 2.
 */
export function createMockAuthRepository(): AuthRepository {
  return {
    async getSession(): Promise<AdminSession | null> {
      return readSession();
    },

    onAuthStateChanged(callback: (session: AdminSession | null) => void): Unsubscribe {
      callback(readSession());
      return subscribeMockKey(MOCK_STORAGE_KEYS.session, () => {
        callback(readSession());
      });
    },

    async signIn(input: SignInInput): Promise<AdminSession> {
      const email = input.email.trim() || "demo@jannyvee.local";
      const session: AdminSession = {
        uid: "demo-admin-local",
        email,
        displayName: "Demo Admin (Not Authenticated)",
        isDemo: true,
        isAdmin: true,
      };
      writeMockJson(MOCK_STORAGE_KEYS.session, session);
      return session;
    },

    async signOut(): Promise<void> {
      removeMockKey(MOCK_STORAGE_KEYS.session);
    },
  };
}
