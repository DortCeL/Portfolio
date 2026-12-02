import { redirect } from "next/navigation";
import { isAdmin } from "../../../lib/auth";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center justify-center bg-manga-paper px-4 text-manga-black">
      <div className="w-full max-w-sm border-[3px] border-manga-black bg-white p-6 shadow-[8px_8px_0_#0c0c0d]">
        <p className="font-mono text-[11px] font-bold tracking-wider text-manga-orange uppercase">
          // Portfolio admin
        </p>
        <h1 className="mt-2 text-3xl font-black italic">Sign in</h1>
        <p className="mt-2 text-sm text-manga-black/70">
          This is only for you. The password lives in ADMIN_PASSWORD.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
