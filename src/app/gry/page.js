"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import styles from "./gry.module.css";

const CATEGORIES = [
  "Wszystkie",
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

function formatRating(value) {
  const num = Number(value);
  if (!num) return "—";
  return num.toFixed(1);
}

export default function GryPage() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Wszystkie");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch("/api/gry", { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || "Nie udało się pobrać listy gier.");
        }
        if (active) {
          setGames(Array.isArray(data.games) ? data.games : []);
        }
      } catch (e) {
        if (active) setError(e.message || "Wystąpił błąd podczas ładowania.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = games.filter((g) => {
      const matchesQuery =
        !q ||
        g.tytul?.toLowerCase().includes(q) ||
        g.opis?.toLowerCase().includes(q) ||
        g.kategoria?.toLowerCase().includes(q);
      const matchesCategory =
        category === "Wszystkie" || g.kategoria === category;
      return matchesQuery && matchesCategory;
    });

    list.sort((a, b) => {
      if (sort === "rating") {
        return (Number(b.averageRating) || 0) - (Number(a.averageRating) || 0);
      }
      if (sort === "title") {
        return (a.tytul || "").localeCompare(b.tytul || "", "pl");
      }
      // newest: higher id first (fallback)
      return (b.id || 0) - (a.id || 0);
    });

    return list;
  }, [games, query, category, sort]);

  return (
    <main className={styles.page}>
      <div className="container-page">
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>KATALOG</p>
            <h1 className={styles.title}>Wszystkie gry</h1>
            <p className={styles.lead}>
              Przeglądaj gry dodane do bazy, filtruj po kategorii i sprawdzaj oceny graczy.
            </p>
          </div>
          <Link href="/panel" className={styles.addBtn}>
            + Dodaj grę
          </Link>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <span className={styles.searchIcon} aria-hidden="true">⌕</span>
            <input
              type="text"
              className={styles.search}
              placeholder="Szukaj po tytule, opisie lub kategorii..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Szukaj gry"
            />
          </div>

          <div className={styles.filters}>
            <label className={styles.filterLabel}>
              <span>Kategoria</span>
              <select
                className={styles.select}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.filterLabel}>
              <span>Sortowanie</span>
              <select
                className={styles.select}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Najnowsze</option>
                <option value="rating">Najwyżej oceniane</option>
                <option value="title">A–Z</option>
              </select>
            </label>
          </div>
        </div>

        <div className={styles.metaBar}>
          <span className={styles.count}>
            {loading ? "Ładowanie..." : `Znaleziono: ${filtered.length}`}
          </span>
          {!loading && !error && games.length > 0 && (
            <span className={styles.metaHint}>Dane pobrane z bazy</span>
          )}
        </div>

        {error && (
          <div className={styles.stateBox} role="alert">
            <p className={styles.stateTitle}>Nie udało się wczytać gier</p>
            <p className={styles.stateText}>{error}</p>
            <p className={styles.stateTextMuted}>
              Sprawdź połączenie z bazą danych i czy serwer aplikacji działa poprawnie.
            </p>
          </div>
        )}

        {loading && !error && (
          <div className={styles.grid}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={styles.skeleton} aria-hidden="true">
                <div className={styles.skelTop} />
                <div className={styles.skelTitle} />
                <div className={styles.skelLine} />
                <div className={styles.skelLineShort} />
              </div>
            ))}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className={styles.stateBox}>
            <p className={styles.stateTitle}>
              {games.length === 0 ? "Brak gier w bazie" : "Brak wyników"}
            </p>
            <p className={styles.stateText}>
              {games.length === 0
                ? "Baza nie zawiera jeszcze żadnych gier. Dodaj pierwszą pozycję w panelu."
                : "Spróbuj zmienić frazę wyszukiwania lub wybraną kategorię."}
            </p>
            {games.length === 0 && (
              <Link href="/panel" className={styles.stateBtn}>
                Dodaj pierwszą grę
              </Link>
            )}
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className={styles.grid}>
            {filtered.map((game) => (
              <Link href={`/gry/${game.id}`} key={game.id} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.category}>{game.kategoria || "Inne"}</span>
                  <span className={styles.rating}>
                    <span className={styles.star}>★</span>
                    {formatRating(game.averageRating)}
                    <span className={styles.ratingMax}>/10</span>
                  </span>
                </div>

                <h2 className={styles.cardTitle}>{game.tytul}</h2>
                <p className={styles.cardDesc}>
                  {game.opis || "Brak opisu dla tej gry."}
                </p>

                <div className={styles.cardFooter}>
                  <span className={styles.cardCta}>Zobacz szczegóły →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
