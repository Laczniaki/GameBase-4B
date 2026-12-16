import Link from "next/link";
import prisma from "../lib/prisma";
import { syncGamesFromExternalApi } from "../lib/externalGames";
import styles from "./top.module.css";

export const dynamic = "force-dynamic";

async function getTopGames() {
  try {
    await syncGamesFromExternalApi(1200);

    const games = await prisma.gra.findMany({
      include: {
        oceny: {
          select: { wartosc: true },
        },
      },
    });

    const ranked = games
      .map((game) => {
        const count = game.oceny.length;
        const avg = count
          ? game.oceny.reduce((sum, r) => sum + r.wartosc, 0) / count
          : 0;
        return {
          id: game.id,
          tytul: game.tytul,
          kategoria: game.kategoria,
          opis: game.opis,
          averageRating: avg,
          ratingsCount: count,
        };
      })
      .sort(
        (a, b) =>
          b.averageRating - a.averageRating ||
          b.ratingsCount - a.ratingsCount ||
          a.tytul.localeCompare(b.tytul, "pl")
      )
      .slice(0, 10);

    return ranked;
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
