"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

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
    <main>
      <h1>Logowanie</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            required
          />
        </div>

        <div>
          <label htmlFor="haslo">Hasło</label>
          <input
            id="haslo"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </div>

        {blad && <p role="alert">{blad}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logowanie..." : "Zaloguj się"}
        </button>
      </form>
    </main>
  );
}