"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";

export function LoginForm() {
  const [loginState, submitLogin, isCheckingPassword] = useActionState(loginAction, null);

  return (
    <form action={submitLogin} className="space-y-4">
      <label className="block">
        <span className="font-mono text-[11px] font-bold tracking-wider text-manga-orange uppercase">
          Password
        </span>
        <input
          name="password"
          type="password"
          required
          autoFocus
          className="mt-1 w-full border-[3px] border-manga-black bg-white px-3 py-2 text-manga-black outline-none"
        />
      </label>
      {loginState?.error && (
        <p className="font-mono text-xs font-bold text-manga-red">{loginState.error}</p>
      )}
      <button
        type="submit"
        disabled={isCheckingPassword}
        className="ink-btn disabled:opacity-60"
      >
        {isCheckingPassword ? "Checking..." : "Sign in"}
      </button>
    </form>
  );
}
