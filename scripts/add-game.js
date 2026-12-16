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

  return (
    <form>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Tytuł gry"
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
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Opis gry"
        required
      />

      <button type="submit">Dodaj grę</button>
    </form>
  );
}