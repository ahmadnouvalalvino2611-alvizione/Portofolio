import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!supabase) {
      setError("Supabase belum dikonfigurasi. Periksa VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.");
      return;
    }
    setIsLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setIsLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    navigate("/admin", { replace: true });
  }

  return (
    <main className="admin-shell min-h-screen px-6 py-10 md:px-[8vw] md:py-16">
      <div className="mx-auto max-w-md">
        <Link to="/" className="mb-12 inline-flex items-center gap-2 text-sm text-[#a5a39b] transition hover:text-[#f6d45a]"><ArrowLeft size={16} /> Kembali ke portfolio</Link>
        <div className="admin-panel p-6 md:p-9">
          <div className="mb-8 flex items-center gap-4"><span className="grid size-12 place-items-center bg-[#f6d45a] text-[#080808]"><LockKeyhole size={21} /></span><div><p className="admin-kicker">PRIVATE AREA</p><h1 className="text-3xl font-bold text-[#f5f5f5]">Admin Login</h1></div></div>
          <p className="mb-8 text-sm leading-6 text-[#a5a39b]">Masuk untuk mengelola konten portfolio melalui Supabase.</p>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <label className="admin-field"><span>Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="admin@email.com" /></label>
            <label className="admin-field"><span>Password</span><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required placeholder="••••••••" /></label>
            {error && <p className="border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
            <button type="submit" className="admin-primary w-full" disabled={isLoading}>{isLoading ? "Memproses..." : "Masuk ke Dashboard"}</button>
          </form>
        </div>
      </div>
    </main>
  );
}
