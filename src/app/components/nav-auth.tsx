"use client";

import { useAuth } from "../../lib/supabase/auth-context";

export function NavAuth() {
  const { user, loading, signOut } = useAuth();

  if (loading) return null;

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-gray-400 text-xs truncate max-w-[120px]">
          {user.email}
        </span>
        <button
          onClick={signOut}
          className="text-gray-500 hover:text-white transition-colors text-xs"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <a
      href="/auth/login"
      className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-white text-xs font-medium transition-colors"
    >
      Sign in
    </a>
  );
}
