"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";
import { AdminButton } from "../fields";

export function LoginForm() {
  const [loginState, submitLogin, isCheckingPassword] = useActionState(loginAction, null);

  return (
    <form action={submitLogin} className="space-y-4">
      <label className="block">
        <span className="block text-[11px] font-bold tracking-[0.08em] text-[#e8a46a] uppercase">
          Admin password
        </span>
        <span className="mt-0.5 block text-[11px] text-white/45">Required to open the editor</span>
        <input
          name="password"
          type="password"
          required
          autoFocus
          placeholder="Enter password"
          className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0c0f16] px-3 py-2 text-sm text-[#f4f1ea] outline-none transition focus:border-[#e8a46a]"
        />
      </label>
      {loginState?.error && (
        <p className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-300">
          {loginState.error}
        </p>
      )}
      <AdminButton type="submit" tone="primary" disabled={isCheckingPassword} className="w-full">
        {isCheckingPassword ? "Checking password..." : "Sign in to editor"}
      </AdminButton>
    </form>
  );
}
