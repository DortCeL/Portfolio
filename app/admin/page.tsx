import { redirect } from "next/navigation";
import { isAdmin } from "../../lib/auth";
import { loadSiteContent } from "../../lib/content";
import { portfolioDatabaseIsConfigured } from "../../lib/mongodb";
import { AdminEditor } from "./AdminEditor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const content = await loadSiteContent();

  return <AdminEditor initial={content} dbReady={portfolioDatabaseIsConfigured()} />;
}
