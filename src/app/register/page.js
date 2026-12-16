"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerAccount } from "./actions";

export default function RejestracjaPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [haslo, setHaslo] = useState("");
  const [blad, setBlad] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBlad("");
    setLoading(true);

    const emailTrimmed = email.trim().toLowerCase();
    const hasloTrimmed = haslo.trim();

    if (!emailTrimmed || !hasloTrimmed) {
      setBlad("Wypełnij wszystkie pola.");
      setLoading(false);
      return;
    }

    try {
      await registerAccount({ email: emailTrimmed, password: hasloTrimmed });
      router.push("/login");
    } catch (error) {
      console.error("[REJESTRACJA] Błąd:", error);
      setBlad("Wystąpił błąd podczas rejestracji.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Rejestracja</h1>

      {blad && <p>{blad}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div>
          <label>Hasło</label>
          <input value={haslo} onChange={(e) => setHaslo(e.target.value)} type="password" required />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Rejestrowanie..." : "Zarejestruj się"}
        </button>
      </form>

    </main>
  );
}
