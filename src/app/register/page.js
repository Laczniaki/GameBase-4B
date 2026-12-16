"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerAccount } from "./actions";
import styles from "./register.module.css";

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
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>DOŁĄCZ DO GAMEBASE</p>
        <h1 className={styles.title}>Załóż konto</h1>
        <p className={styles.lead}>
          Utwórz konto, aby oceniać gry i dodawać nowe pozycje do bazy.
        </p>

        {blad && <p className={styles.error}>{blad}</p>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="twoj@email.pl"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="haslo">Hasło</label>
            <input
              id="haslo"
              value={haslo}
              onChange={(e) => setHaslo(e.target.value)}
              type="password"
              placeholder="Minimum kilka znaków"
              required
            />
          </div>

          <button type="submit" disabled={loading} className={styles.submit}>
            {loading ? "Rejestrowanie..." : "Zarejestruj się"}
          </button>
        </form>

        <p className={styles.footer}>
          Masz już konto? <Link href="/login">Zaloguj się</Link>
        </p>
      </div>
    </main>
  );
}
