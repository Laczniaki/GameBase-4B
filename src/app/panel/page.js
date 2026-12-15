"use client";

import { useState } from "react";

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
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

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

      setMessage("Gra została dodana!");
      setTitle("");
      setCategory("");
      setDesc("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Tytuł gry"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select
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

      <textarea
        placeholder="Opis gry"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Dodawanie..." : "Dodaj grę"}
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}