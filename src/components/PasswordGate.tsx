"use client";

import { useState, useEffect } from "react";

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [authorized, setAuthorized] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("authorized") === "true") {
      setAuthorized(true);
    }
    setChecking(false);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.toLowerCase() === "sara") {
      sessionStorage.setItem("authorized", "true");
      setAuthorized(true);
    } else {
      setError(true);
      setInput("");
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-[var(--s12-cream)] flex items-center justify-center">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--s12-gray-light)]">
          Loading...
        </p>
      </div>
    );
  }

  if (authorized) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[var(--s12-cream)] flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="text-center max-w-sm w-full">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--s12-orange)] mb-2">
          Studio 1299
        </p>
        <h1 className="font-[family-name:var(--font-dm-serif)] text-3xl mb-8">
          This page is private.
        </h1>
        <input
          type="password"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError(false);
          }}
          placeholder="Enter password"
          autoFocus
          className="w-full px-4 py-3 border border-[var(--s12-border)] rounded-sm bg-white text-[var(--s12-black)] text-center text-sm focus:outline-none focus:border-[var(--s12-orange)] transition-colors"
        />
        {error && (
          <p className="text-sm text-red-500 mt-2">Incorrect password.</p>
        )}
        <button
          type="submit"
          className="mt-4 w-full bg-[var(--s12-orange)] text-white px-6 py-3 text-sm uppercase tracking-[0.15em] font-medium rounded-sm transition-opacity hover:opacity-90"
        >
          Enter
        </button>
      </form>
    </div>
  );
}
