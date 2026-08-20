"use client";

import { useEffect, useState } from "react";
import supabase from "@/lib/browserSupabase";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const sendMagicLink = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.href } });
      if (error) setError(error.message);
      else setNotice("Magic link sent — check your email. You'll be signed in after clicking the link.");
    } catch (e: any) {
      setError(e?.message || String(e));
    } finally {
      setLoading(false);
    }
  };

  const verifySession = async (token?: string) => {
    setLoading(true);
    setError("");
    try {
      const t = token || (await supabase.auth.getSession()).data?.session?.access_token;
      if (!t) return;
      const params = new URLSearchParams(window.location.search);
      const nextParam = params.get('next');
      const res = await fetch('/api/admin/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ access_token: t, next: nextParam }) });
      const data = await res.json();
      if (!data.success) setError(data.error || 'Session verification failed');
      else {
        const dest = data.next || nextParam || '/admin';
        // ensure dest is same-origin and starts with /
        try {
          const url = new URL(dest, window.location.origin);
          if (url.origin === window.location.origin) window.location.replace(url.pathname + url.search + url.hash);
          else window.location.replace('/admin');
        } catch (e) {
          window.location.replace('/admin');
        }
      }
    } catch (e: any) {
      setError(e?.message || String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // On mount, if Supabase has a session (after magic link), verify it automatically.
    let mounted = true;
    (async () => {
      try {
        const s = await supabase.auth.getSession();
        const token = s.data?.session?.access_token;
        if (mounted && token) await verifySession(token);
      } catch (e) {
        // ignore
      }
    })();

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const token = (session as any)?.access_token || (session as any)?.data?.session?.access_token;
      if (token) verifySession(token as string);
    });

    return () => {
      mounted = false;
      data?.subscription?.unsubscribe?.();
    };
  }, []);

  return (
    <div className="max-w-md space-y-6">
      <form onSubmit={sendMagicLink} className="space-y-2">
        <label className="form-label">Sign in with Magic Link (admin email)</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="form-input mt-2" />
        <div className="flex gap-2 mt-2">
          <button type="submit" disabled={loading || !email} className="btn-primary">Send Magic Link</button>
        </div>
        {notice && <div className="text-sm text-green-600">{notice}</div>}
      </form>

      {error && <div className="text-sm text-red-600">{error}</div>}
    </div>
  );
}
