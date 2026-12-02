"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { SiteContent } from "../data/portfolio";
import {
  createSessionToken,
  isAdmin,
  passwordsMatch,
  sessionCookieName,
  sessionCookieOptions,
} from "../../lib/auth";
import { saveSiteContent } from "../../lib/content";

export async function loginAction(
  _previousState: { error?: string } | null,
  formData: FormData,
) {
  const storedPassword = process.env.ADMIN_PASSWORD;
  if (!storedPassword) {
    return { error: "Set ADMIN_PASSWORD in the environment before signing in." };
  }
  const typedPassword = String(formData.get("password") ?? "");
  if (!passwordsMatch(typedPassword, storedPassword)) {
    return { error: "Wrong password." };
  }
  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName(), createSessionToken(), sessionCookieOptions());
  redirect("/admin");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieName());
  redirect("/admin/login");
}

export async function saveContentAction(input: SiteContent) {
  if (!(await isAdmin())) {
    return { ok: false as const, error: "You are signed out. Refresh and log in again." };
  }
  try {
    await saveSiteContent(input);
    revalidatePath("/");
    return { ok: true as const };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Save failed.";
    return { ok: false as const, error: message };
  }
}
