"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./login.module.css";

export default function LogowaniePage() {
  const router = useRouter();

  const [blad, setBlad] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBlad("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const email = String(formData.get("email") || "")
      .trim()
      .toLowerCase();

    const password = String(formData.get("password") || "");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setBlad("Nieprawidłowy email lub hasło.");
        return;
      }

      router.push("/panel");
      router.refresh();
    } catch (error) {
      console.error("[LOGIN] Błąd:", error);
      setBlad("Wystąpił błąd podczas logowania.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>WITAJ PONOWNIE</p>
        <h1 className={styles.title}>Zaloguj się</h1>
        <p className={styles.lead}>
          Zaloguj się, aby dodawać gry i wystawiać oceny.
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="twoj@email.pl"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="haslo">Hasło</label>
            <input
              id="haslo"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Twoje hasło"
              required
            />
          </div>

          {blad && <p role="alert" className={styles.error}>{blad}</p>}

          <button type="submit" disabled={loading} className={styles.submit}>
            {loading ? "Logowanie..." : "Zaloguj się"}
          </button>
        </form>

        <p className={styles.footer}>
          Nie masz konta? <Link href="/register">Zarejestruj się</Link>
        </p>
      </div>
    </main>
  );
}
