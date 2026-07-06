"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../lib/supabase/auth-context";
import { getUserQuizHistory, getSubscription } from "../../lib/supabase/data";
import { personalityTypes } from "../../lib/personality-types";
import { FinancialPersonalityCode } from "../../lib/types";

interface QuizHistoryItem {
  id: string;
  personality_code: string;
  spectrum_scores: { risk: number; origin: number; decision: number; values: number };
  completed_at: string;
}

interface SubscriptionData {
  plan: string;
  status: string;
  current_period_end: string | null;
}

export default function AccountPage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const [quizHistory, setQuizHistory] = useState<QuizHistoryItem[]>([]);
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login?redirect=/account");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      Promise.all([
        getUserQuizHistory(user.id),
        getSubscription(user.id),
      ]).then(([history, sub]) => {
        setQuizHistory(history ?? []);
        setSubscription(sub);
        setDataLoading(false);
      }).catch(() => setDataLoading(false));
    }
  }, [user]);

  if (loading || !user) {
    return <div className="mx-auto max-w-2xl px-4 py-20 text-center text-gray-400">Loading...</div>;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Account</h1>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 mb-6">
        <h2 className="text-lg font-semibold mb-3">Profile</h2>
        <p className="text-gray-400 text-sm">{user.email}</p>
        <p className="text-gray-500 text-xs mt-1">
          Joined {new Date(user.created_at).toLocaleDateString()}
        </p>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 mb-6">
        <h2 className="text-lg font-semibold mb-3">Subscription</h2>
        {dataLoading ? (
          <p className="text-gray-400 text-sm">Loading...</p>
        ) : subscription ? (
          <div>
            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
              subscription.plan === "pro"
                ? "bg-indigo-600/20 text-indigo-400"
                : "bg-gray-700 text-gray-300"
            }`}>
              {subscription.plan === "pro" ? "Pro" : "Free"}
            </span>
            <p className="text-gray-500 text-xs mt-2">
              Status: {subscription.status}
              {subscription.current_period_end && (
                <> | Renews {new Date(subscription.current_period_end).toLocaleDateString()}</>
              )}
            </p>
          </div>
        ) : (
          <p className="text-gray-400 text-sm">Free plan</p>
        )}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 mb-6">
        <h2 className="text-lg font-semibold mb-3">Quiz History</h2>
        {dataLoading ? (
          <p className="text-gray-400 text-sm">Loading...</p>
        ) : quizHistory.length === 0 ? (
          <div>
            <p className="text-gray-400 text-sm">No quizzes taken yet.</p>
            <a
              href="/quiz"
              className="inline-block mt-3 text-sm text-indigo-400 hover:text-indigo-300"
            >
              Take the quiz →
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            {quizHistory.map((session) => {
              const type = personalityTypes[session.personality_code as FinancialPersonalityCode];
              return (
                <a
                  key={session.id}
                  href={`/results/${session.personality_code}`}
                  className="block rounded-lg border border-[var(--border)] p-3 hover:border-indigo-500/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{type?.emoji ?? "?"}</span>
                      <span className="font-medium text-sm">{type?.name ?? session.personality_code}</span>
                      <span className="text-gray-500 text-xs">{session.personality_code}</span>
                    </div>
                    <span className="text-gray-500 text-xs">
                      {new Date(session.completed_at).toLocaleDateString()}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>

      <button
        onClick={signOut}
        className="text-sm text-red-400 hover:text-red-300 transition-colors"
      >
        Sign out
      </button>
    </div>
  );
}
