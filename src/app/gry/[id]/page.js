import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "../../lib/prisma";
import styles from "./game.module.css";

export const dynamic = "force-dynamic";

async function getGameData(id) {
  const gameId = Number(id);
  if (!Number.isInteger(gameId) || gameId <= 0) return null;
  try {
    const [game, agg] = await Promise.all([
      prisma.gra.findUnique({
        where: { id: gameId },
        select: { id: true, tytul: true, kategoria: true, opis: true },
      }),
      prisma.ocena.aggregate({
        where: { graId: gameId },
        _avg: { wartosc: true },
        _count: { wartosc: true },
      }),
    ]);

    if (!game) return null;

    return {
      ...game,
      averageRating: agg._avg.wartosc,
      ratingsCount: agg._count.wartosc,
    };
  } catch (error) {
    console.error("Nie udało się pobrać gry:", error);
    return null;
  }
}

export default async function GamePage({ params }) {
  const { id } = await params;
  const game = await getGameData(id);

  if (!game) {
    notFound();
  }

  const average = game.averageRating ? game.averageRating.toFixed(1) : "—";
  const ratingsCount = game.ratingsCount ?? 0;

  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <Link href="/gry" className={styles.back}>
          ← Lista gier
        </Link>

        <div className={styles.heroCard}>
          <div className={styles.heroTop}>
            <span className={styles.category}>{game.kategoria || "Inne"}</span>
          </div>
          <h1 className={styles.title}>{game.tytul}</h1>
          <p className={styles.gameDesc}>
            {game.opis || "Brak opisu dla tej gry."}
          </p>
        </div>

        <div className={styles.summaryRow}>
          <div className={styles.summary}>
            <div className={styles.scoreBlock}>
              <span className={styles.average}>{average}</span>
              <span className={styles.outOf}>/ 10</span>
            </div>
            <div className={styles.summaryMeta}>
              <p className={styles.summaryLabel}>Średnia ocena</p>
              <span className={styles.count}>
                na podstawie {ratingsCount} {ratingsCount === 1 ? "oceny" : "ocen"}
              </span>
            </div>
          </div>

          <Link href={`/gry/${id}/ocen`} className={styles.button}>
            + Wystaw ocenę
          </Link>
        </div>

        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Opinie graczy</h2>
          <span className={styles.sectionCount}>{ratingsCount}</span>
        </div>

        <div className={styles.empty}>
          <span className={styles.emptyIcon}>★</span>
          <p className={styles.emptyTitle}>
            {ratingsCount > 0
              ? `Ta gra ma już ${ratingsCount} ${ratingsCount === 1 ? "ocenę" : "ocen"}`
              : "Nie ma jeszcze żadnych ocen"}
          </p>
          <p className={styles.emptyText}>
            {ratingsCount > 0
              ? "Średnia jest liczona na podstawie ocen użytkowników. Możesz dodać swoją ocenę powyżej."
              : "Bądź pierwszą osobą, która oceni tę grę."}
          </p>
        </div>
      </section>
    </main>
  );
}
