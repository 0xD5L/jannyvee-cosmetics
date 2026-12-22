export interface AdminSession {
  uid: string;
  email: string;
  displayName: string;
  /** True only in Phase 1 mock mode. Indicates this is NOT real security. */
  isDemo: boolean;
  /** Verified against the admins/{uid} allowlist in Phase 2 Firebase mode. */
  isAdmin: boolean;
}

export interface SignInInput {
  email: string;
  password: string;
}
