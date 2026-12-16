"use client";

import { useState } from "react";
import styles from "./panel.module.css";

const kategorie = [
  "Akcja",
  "Przygodowe",
  "RPG",
  "Strategiczne",
  "Symulacyjne",
  "Sportowe",
  "Wyścigowe",
  "Horror",
  "Logiczne",
  "Inne",
];

export default function DodajGre() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [desc, setDesc] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setIsError(false);

    try {
      const response = await fetch("/api/gry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          category,
          desc,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Nie udało się dodać gry.");
      }

      setMessage("Gra została dodana do bazy.");
      setTitle("");
      setCategory("");
      setDesc("");
    } catch (error) {
      setIsError(true);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>PANEL</p>
        <h1 className={styles.title}>Dodaj nową grę</h1>
        <p className={styles.lead}>
          Uzupełnij informacje o grze. Po zapisaniu pojawi się ona w katalogu GameBase.
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="title">Tytuł gry</label>
            <input
              id="title"
              type="text"
              placeholder="np. The Witcher 3: Wild Hunt"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="category">Kategoria</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="" disabled>
                Wybierz kategorię
              </option>

              {kategorie.map((kat) => (
                <option key={kat} value={kat}>
                  {kat}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="desc">Opis</label>
            <textarea
              id="desc"
              placeholder="Krótki opis gry..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              required
            />
          </div>

          {message && (
            <p className={`${styles.message} ${isError ? styles.error : styles.success}`}>
              {message}
            </p>
          )}

          <button type="submit" disabled={loading} className={styles.submit}>
            {loading ? "Dodawanie..." : "Dodaj grę"}
          </button>
        </form>

        <p className={styles.note}>
          Dodawanie gier wymaga uprawnień administratora. Jeśli nie jesteś zalogowany jako admin,
          API zwróci błąd autoryzacji.
        </p>
      </div>
    </main>
  );
}
