"use client";

import { useState } from "react";

interface Rewrites {
  professional: string;
  casual: string;
  academic: string;
  persuasive: string;
  empathetic: string;
  genz: string;
}

const TONE_CONFIG: {
  key: keyof Rewrites;
  label: string;
}[] = [
  { key: "professional", label: "Professional & Corporate" },
  { key: "casual", label: "Casual & Friendly" },
  { key: "academic", label: "Academic & Scholarly" },
  { key: "persuasive", label: "Persuasive & Sales" },
  { key: "empathetic", label: "Empathetic & Supportive" },
  { key: "genz", label: "Gen-Z & Internet" },
];

const BADGE_COLORS: Record<string, string> = {
  professional: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  casual: "bg-green-500/20 text-green-400 border border-green-500/30",
  academic: "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  persuasive: "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  empathetic: "bg-pink-500/20 text-pink-400 border border-pink-500/30",
  genz: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
};

export default function Home() {
  const [text, setText] = useState("");
  const [rewrites, setRewrites] = useState<Rewrites | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || loading) return;

    setLoading(true);
    setError("");
    setRewrites(null);

    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setRewrites(data.rewrites);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function copyToClipboard(key: string, content: string) {
    navigator.clipboard.writeText(content);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 sm:py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2">
          <span className="text-zinc-50">Tone</span>
          <span className="text-blue-400">Shift</span>
        </h1>
        <p className="text-zinc-400 text-lg">
          Paste any text. Get 6 rewrites in different tones — instantly.
        </p>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="mb-8">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here... (up to 5,000 characters)"
          maxLength={5000}
          rows={5}
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 resize-y text-base"
        />
        <div className="flex items-center justify-between mt-3">
          <span className="text-zinc-500 text-sm">
            {text.length.toLocaleString()} / 5,000
          </span>
          <button
            type="submit"
            disabled={!text.trim() || loading}
            className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium transition-colors text-sm"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Rewriting...
              </span>
            ) : (
              "Rewrite in 6 Tones"
            )}
          </button>
        </div>
      </form>

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Original text display */}
      {rewrites && (
        <div className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Original Text
          </span>
          <p className="mt-2 text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap">
            {text}
          </p>
        </div>
      )}

      {/* Results grid */}
      {rewrites && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TONE_CONFIG.map(({ key, label }) => (
            <div
              key={key}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 flex flex-col hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${BADGE_COLORS[key]}`}
                >
                  {label}
                </span>
                <button
                  onClick={() => copyToClipboard(key, rewrites[key])}
                  className="text-zinc-500 hover:text-zinc-300 transition-colors p-1"
                  title="Copy to clipboard"
                >
                  {copiedKey === key ? (
                    <svg
                      className="w-4 h-4 text-green-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  )}
                </button>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed flex-1 whitespace-pre-wrap">
                {rewrites[key]}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 text-center text-zinc-600 text-xs">
        Powered by Groq + Llama 3.3 70B
      </footer>
    </main>
  );
}
