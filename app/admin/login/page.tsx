import { redirect } from "next/navigation";
import { isAdmin } from "../../../lib/auth";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center justify-center px-4 text-[#f4f1ea]">
      <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#10141c] p-6 shadow-[0_24px_80px_rgb(0_0_0_/_0.45)]">
        <p className="font-mono text-[11px] font-bold tracking-wider text-[#e8a46a] uppercase">
          Portfolio admin
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Sign in</h1>
        <p className="mt-2 text-sm leading-relaxed text-white/55">
          Private editor for your portfolio content. Password comes from{" "}
          <code className="font-mono text-[12px] text-[#e8a46a]">ADMIN_PASSWORD</code>.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
