import { useSession } from "@tanstack/react-start/server";

// This gate is intentionally minimal: a single hardcoded admin/password pair
// (ADMIN_USERNAME/ADMIN_PASSWORD env vars) rather than a full user/role
// system, because this site has no auth infrastructure at all today and the
// only requirement is "keep /admin private, don't touch public SEO pages."
// If this dashboard ever needs more than one admin, replace the env-var
// check in admin.functions.ts's loginAdmin with a real user store — the
// session plumbing here (TanStack Start's encrypted useSession cookie)
// doesn't need to change.
type AdminSessionData = {
  isAdmin?: boolean;
};

/** True once ADMIN_SESSION_SECRET is set to a usable value. Callers should
 * check this before touching the session so a missing production env var
 * degrades to "not authenticated" instead of throwing and crashing the
 * whole SSR response (see getAdminSessionConfig). */
export function isAdminSessionConfigured(): boolean {
  const password = process.env["ADMIN_SESSION_SECRET"];
  return Boolean(password && password.length >= 32);
}

// Read env vars inside the function, not at module scope — module-level
// reads happen before any request exists and are unsafe on edge runtimes.
export function getAdminSessionConfig() {
  const password = process.env["ADMIN_SESSION_SECRET"];
  if (!password || password.length < 32) {
    throw new Error(
      "ADMIN_SESSION_SECRET must be set to a random string of at least 32 characters (see .env.local).",
    );
  }

  return {
    password,
    name: "rl_admin_session",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    cookie: {
      httpOnly: true,
      secure: process.env["NODE_ENV"] === "production",
      sameSite: "lax" as const,
      path: "/",
    },
  };
}

export function getAdminSession() {
  // Not a React hook — this is TanStack Start's server-side encrypted-cookie
  // session helper (see @tanstack/react-start/server). The lint rule matches
  // on the "use*" name alone; disabling it here is safe.
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return useSession<AdminSessionData>(getAdminSessionConfig());
}

/** Throws if the current request doesn't carry a valid admin session. Call
 * this inside every server function that reads real analytics data — the
 * route's `beforeLoad` redirect is UX only, not the security boundary. */
export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session.data.isAdmin) {
    throw new Error("Unauthorized");
  }
  return session;
}
