import { createServerFn } from "@tanstack/react-start";
import { getAdminSession, isAdminSessionConfigured } from "./adminAuth.server";

function isCredentialsShape(data: unknown): data is { username: string; password: string } {
  return (
    typeof data === "object" &&
    data !== null &&
    "username" in data &&
    typeof (data as { username: unknown }).username === "string" &&
    "password" in data &&
    typeof (data as { password: unknown }).password === "string"
  );
}

export const loginAdmin = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (!isCredentialsShape(data)) {
      throw new Error("Username and password are required.");
    }
    return data;
  })
  .handler(async ({ data }) => {
    if (!isAdminSessionConfigured()) {
      console.error(
        "[admin] login blocked: ADMIN_SESSION_SECRET is not configured on this server.",
      );
      throw new Error("Admin login isn't configured on this server yet.");
    }

    const expectedUsername = process.env["ADMIN_USERNAME"] ?? "";
    const expectedPassword = process.env["ADMIN_PASSWORD"] ?? "";

    const ok =
      expectedUsername.length > 0 &&
      data.username === expectedUsername &&
      data.password === expectedPassword;

    if (!ok) {
      throw new Error("Invalid username or password.");
    }

    const session = await getAdminSession();
    await session.update({ isAdmin: true });
    return { success: true as const };
  });

export const logoutAdmin = createServerFn({ method: "POST" }).handler(async () => {
  if (!isAdminSessionConfigured()) return { success: true as const };
  const session = await getAdminSession();
  await session.clear();
  return { success: true as const };
});

/** Never throws — used by the /admin login page and /admin/analytics's
 * beforeLoad guard to check auth state without erroring on a fresh visit.
 * A missing/invalid ADMIN_SESSION_SECRET is a server misconfiguration, not
 * a reason to crash the whole route — report "not authenticated" instead so
 * the login page still renders. */
export const checkAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  if (!isAdminSessionConfigured()) {
    console.error(
      "[admin] ADMIN_SESSION_SECRET is not configured on this server — set it in the production environment.",
    );
    return { authenticated: false };
  }
  const session = await getAdminSession();
  return { authenticated: session.data.isAdmin === true };
});
