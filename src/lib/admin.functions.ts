import { createServerFn } from "@tanstack/react-start";
import { getAdminSession } from "./adminAuth.server";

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
  const session = await getAdminSession();
  await session.clear();
  return { success: true as const };
});

/** Never throws — used by the /admin login page and /admin/analytics's
 * beforeLoad guard to check auth state without erroring on a fresh visit. */
export const checkAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  const session = await getAdminSession();
  return { authenticated: session.data.isAdmin === true };
});
