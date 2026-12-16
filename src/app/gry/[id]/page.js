
import Link from "next/link";
import { getReviews } from "./ocen/actions";
import styles from "./game.module.css";

export default async function GamePage({ params }) {
  const { id } = await params;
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

        <h1>Oceny użytkowników</h1>
        <p className={styles.description}>
          Sprawdź opinie innych graczy i podziel się własną.
        </p>

        <div className={styles.summary}>
          <div>
            <span className={styles.average}>{average}</span>
            <span className={styles.outOf}> / 10</span>
          </div>

          <p>Średnia ocena</p>
          <span className={styles.count}>
            {reviews.length} {reviews.length === 1 ? "opinia" : "opinii"}
          </span>
        </div>

        <Link
          href={`/gry/${id}/ocen`}
          className={styles.button}
        >
          + Wystaw ocenę
        </Link>

        <h2>Opinie graczy</h2>

        {reviews.length > 0 ? (
          <div className={styles.reviews}>
            {reviews.map((review, index) => (
              <article key={index} className={styles.review}>
                <div className={styles.reviewHeader}>
                  <strong>Użytkownik</strong>
                  <span>{review.rating}/10 ★</span>
                </div>

                <p>{review.opinion}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <span>☆</span>
            <p>Nie ma jeszcze żadnych opinii.</p>
            <p>Bądź pierwszą osobą, która oceni tę grę!</p>
          </div>
        )}
      </section>
    </main>
  );
}
