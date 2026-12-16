
import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "../../lib/prisma";
import { getReviews } from "./ocen/actions";
import styles from "./game.module.css";

export const dynamic = "force-dynamic";


async function getGame(id) {
  const gameId = Number(id);
  if (!Number.isInteger(gameId) || gameId <= 0) return null;
  try {
    return await prisma.gra.findUnique({
      where: { id: gameId },
    });
  } catch (error) {
    console.error("Nie udało się pobrać gry:", error);
    return null;
  }
}

export default async function GamePage({ params }) {
  const { id } = await params;
  const game = await getGame(id);

  if (!game) {
    notFound();
  }

  const reviews = await getReviews(id);

  const average = reviews.length
    ? (
        reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : "—";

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
                na podstawie {reviews.length} {reviews.length === 1 ? "opinii" : "opinii"}
              </span>
            </div>
          </div>

          <Link href={`/gry/${id}/ocen`} className={styles.button}>
            + Wystaw ocenę
          </Link>
        </div>

        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Opinie graczy</h2>
          <span className={styles.sectionCount}>{reviews.length}</span>
        </div>

        {reviews.length > 0 ? (
          <div className={styles.reviews}>
            {reviews.map((review, index) => (
              <article key={index} className={styles.review}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewer}>
                    <span className={styles.avatar}>U</span>
                    <strong>Użytkownik</strong>
                  </div>
                  <span className={styles.reviewScore}>
                    <span className={styles.star}>★</span> {review.rating}/10
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>☆</span>
            <p className={styles.emptyTitle}>Nie ma jeszcze żadnych ocen</p>
            <p className={styles.emptyText}>Bądź pierwszą osobą, która oceni tę grę.</p>
          </div>
        )}
      </section>
    </main>
  );
}
