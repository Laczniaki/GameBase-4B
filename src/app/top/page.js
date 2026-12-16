import Link from "next/link";
import prisma from "../lib/prisma";
import { syncGamesFromExternalApi } from "../lib/externalGames";
import styles from "./top.module.css";

export const dynamic = "force-dynamic";

async function getTopGames() {
  try {
    await syncGamesFromExternalApi(1200);

    // Aggregate in DB, take top 10, then fetch only those games.
    const topAgg = await prisma.ocena.groupBy({
      by: ["graId"],
      _avg: { wartosc: true },
      _count: { wartosc: true },
      orderBy: [
        { _avg: { wartosc: "desc" } },
        { _count: { wartosc: "desc" } },
      ],
      take: 10,
    });

    if (topAgg.length === 0) return [];

    const ids = topAgg.map((a) => a.graId);
    const games = await prisma.gra.findMany({
      where: { id: { in: ids } },
      select: { id: true, tytul: true, kategoria: true, opis: true },
    });
    const gameMap = new Map(games.map((g) => [g.id, g]));

    return topAgg
      .map((a) => {
        const game = gameMap.get(a.graId);
        if (!game) return null;
        return {
          ...game,
          averageRating: a._avg.wartosc ?? 0,
          ratingsCount: a._count.wartosc ?? 0,
        };
      })
      .filter(Boolean);
  } catch (error) {
    console.error("Nie udało się pobrać top gier:", error);
    return [];
  }
}

function formatRating(value) {
  if (!value) return "—";
  return value.toFixed(1);
}

export default async function TopPage() {
  const games = await getTopGames();

  return (
    <main className={styles.page}>
      <div className="container-page">
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>RANKING</p>
            <h1 className={styles.title}>Top 10 gier</h1>
            <p className={styles.lead}>
              Najlepiej oceniane gry w GameBase. Ranking jest liczony na podstawie średniej
              ocen użytkowników zapisanych w bazie.
            </p>
          </div>
          <Link href="/gry" className={styles.allLink}>
            Zobacz wszystkie gry →
          </Link>
        </div>

        {games.length > 0 ? (
          <div className={styles.list}>
            {games.map((game, index) => (
              <Link href={`/gry/${game.id}`} key={game.id} className={styles.row}>
                <div className={styles.rank}>
                  <span className={styles.rankNum}>{index + 1}</span>
                </div>

                <div className={styles.main}>
                  <div className={styles.topLine}>
                    <span className={styles.category}>{game.kategoria || "Inne"}</span>
                    <span className={styles.ratingCount}>
                      {game.ratingsCount} {game.ratingsCount === 1 ? "ocena" : "ocen"}
                    </span>
                  </div>
                  <h2 className={styles.gameTitle}>{game.tytul}</h2>
                  <p className={styles.desc}>{game.opis || "Brak opisu dla tej gry."}</p>
                </div>

                <div className={styles.score}>
                  <span className={styles.star}>★</span>
                  <span className={styles.scoreValue}>{formatRating(game.averageRating)}</span>
                  <span className={styles.scoreMax}>/10</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Brak gier do wyświetlenia</p>
            <p className={styles.emptyText}>
              Gdy w bazie pojawią się gry i oceny, tutaj zobaczysz ranking Top 10.
            </p>
            <Link href="/gry" className={styles.emptyBtn}>
              Przejdź do katalogu
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
