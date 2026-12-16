import prisma from "./prisma";

const GENRE_MAP = {
  Shooter: "Akcja",
  MMORPG: "RPG",
  ARPG: "RPG",
  "Action RPG": "RPG",
  "Action Game": "Akcja",
  Action: "Akcja",
  RPG: "RPG",
  Strategy: "Strategiczne",
  "Card Game": "Strategiczne",
  Card: "Strategiczne",
  MOBA: "Strategiczne",
  Racing: "Wyścigowe",
  Sports: "Sportowe",
  Sport: "Sportowe",
  Social: "Inne",
  Fighting: "Akcja",
  "Battle Royale": "Akcja",
  MMO: "RPG",
  MMOARPG: "RPG",
  Fantasy: "Przygodowe",
  Horror: "Horror",
  "Sci-Fi": "Akcja",
  Adventure: "Przygodowe",
  Platformer: "Przygodowe",
  Puzzle: "Logiczne",
  Simulation: "Symulacyjne",
  Simulator: "Symulacyjne",
  Racing: "Wyścigowe",
  Music: "Inne",
  Party: "Inne",
  Trivia: "Logiczne",
  Board: "Logiczne",
  Education: "Inne",
};

function mapCategory(genre) {
  if (!genre) return "Inne";
  const raw = Array.isArray(genre) ? genre[0] : genre;
  const g = String(raw || "").trim();
  if (!g) return "Inne";
  if (GENRE_MAP[g]) return GENRE_MAP[g];
  // try partial match
  const lower = g.toLowerCase();
  if (lower.includes("rpg")) return "RPG";
  if (lower.includes("racing") || lower.includes("driving")) return "Wyścigowe";
  if (lower.includes("sport")) return "Sportowe";
  if (lower.includes("puzzle") || lower.includes("logic")) return "Logiczne";
  if (lower.includes("sim")) return "Symulacyjne";
  if (lower.includes("horror") || lower.includes("survival")) return "Horror";
  if (lower.includes("strategy") || lower.includes("tactic")) return "Strategiczne";
  if (lower.includes("adventure") || lower.includes("platform")) return "Przygodowe";
  if (lower.includes("action") || lower.includes("shooter") || lower.includes("fight")) return "Akcja";
  return "Inne";
}

function cleanTitle(v) {
  return String(v || "").replace(/\s+/g, " ").trim();
}

function cleanDesc(v) {
  const s = String(v || "").replace(/\s+/g, " ").trim();
  return s || "Brak opisu.";
}

const SOURCES = [
  {
    name: "freetogame",
    url: "https://www.freetogame.com/api/games",
    map: (g) => ({
      tytul: cleanTitle(g.title),
      kategoria: mapCategory(g.genre),
      opis: cleanDesc(g.short_description),
    }),
  },
  {
    name: "mmobomb",
    url: "https://www.mmobomb.com/api1/games",
    map: (g) => ({
      tytul: cleanTitle(g.title),
      kategoria: mapCategory(g.genre),
      opis: cleanDesc(g.short_description),
    }),
  },
  {
    name: "sampleapis-switch",
    url: "https://api.sampleapis.com/switch/games",
    map: (g) => ({
      tytul: cleanTitle(g.name),
      kategoria: mapCategory(g.genre),
      opis: cleanDesc(
        g.description ||
          (g.publishers && g.publishers[0]
            ? `Gra wydana przez ${Array.isArray(g.publishers) ? g.publishers.join(", ") : g.publishers}.`
            : "")
      ),
    }),
  },
  {
    name: "sampleapis-playstation",
    url: "https://api.sampleapis.com/playstation/games",
    map: (g) => ({
      tytul: cleanTitle(g.name),
      kategoria: mapCategory(g.genre),
      opis: cleanDesc(
        g.description ||
          (g.publishers && g.publishers[0]
            ? `Gra wydana przez ${Array.isArray(g.publishers) ? g.publishers.join(", ") : g.publishers}.`
            : "")
      ),
    }),
  },
  {
    name: "sampleapis-xbox",
    url: "https://api.sampleapis.com/xbox/games",
    map: (g) => ({
      tytul: cleanTitle(g.name),
      kategoria: mapCategory(g.genre),
      opis: cleanDesc(
        g.description ||
          (g.publishers && g.publishers[0]
            ? `Gra wydana przez ${Array.isArray(g.publishers) ? g.publishers.join(", ") : g.publishers}.`
            : "")
      ),
    }),
  },
];

async function fetchSource(source) {
  try {
    const res = await fetch(source.url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) throw new Error(`${source.name} API error: ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map(source.map).filter((g) => g.tytul && g.tytul.length >= 2);
  } catch (error) {
    console.error(`Nie udało się pobrać gier z ${source.name}:`, error.message);
    return [];
  }
}

// Simple in-memory throttle so we don't hammer APIs/DB on every request.
let lastSyncAt = 0;
let lastSyncPromise = null;
const SYNC_TTL_MS = 1000 * 60 * 30; // 30 min

export async function syncGamesFromExternalApi(limit = 1200) {
  const now = Date.now();
  if (now - lastSyncAt < SYNC_TTL_MS) {
    return { synced: 0, source: "cache", skipped: true };
  }
  if (lastSyncPromise) return lastSyncPromise;

  lastSyncPromise = (async () => {
    try {
      const results = await Promise.all(SOURCES.map(fetchSource));
      const all = results.flat();

      // Dedupe by title (case-insensitive)
      const seen = new Set();
      const unique = [];
      for (const g of all) {
        const key = g.tytul.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        unique.push(g);
        if (unique.length >= limit) break;
      }

      // Load existing titles once to minimize queries
      const existing = await prisma.gra.findMany({
        select: { id: true, tytul: true },
      });
      const existingMap = new Map(
        existing.map((e) => [e.tytul.toLowerCase(), e.id])
      );

      const toCreate = [];
      for (const game of unique) {
        const key = game.tytul.toLowerCase();
        const existingId = existingMap.get(key);
        if (existingId) {
          // update existing record (keep in sync)
          try {
            await prisma.gra.update({
              where: { id: existingId },
              data: { kategoria: game.kategoria, opis: game.opis },
            });
          } catch (e) {
            // ignore individual update errors
          }
        } else {
          toCreate.push(game);
        }
      }

      // Batch create new ones
      if (toCreate.length > 0) {
        // createMany is faster and fine here (no relations needed)
        try {
          await prisma.gra.createMany({
            data: toCreate,
            skipDuplicates: true,
          });
        } catch (e) {
          // Fallback: insert one by one if createMany not supported for some reason
          for (const game of toCreate) {
            try {
              await prisma.gra.create({ data: game });
            } catch (_) {
              // skip
            }
          }
        }
      }

      lastSyncAt = Date.now();
      return { synced: unique.length, created: toCreate.length, source: "external-api", total: unique.length };
    } finally {
      lastSyncPromise = null;
    }
  })();

  return lastSyncPromise;
}
