import Link from "next/link";
import { createReview, getUserReview } from "./actions";
import styles from "./review.module.css";

export const dynamic = "force-dynamic";

export default async function ReviewPage({ params }) {
  const { id } = await params;
  const existing = await getUserReview(id);

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <Link href={`/gry/${id}`} className={styles.back}>
          ← Powrót do gry
        </Link>

        <div className={styles.header}>
          <span className={styles.icon}>★</span>
          <p className={styles.subtitle}>TWOJA OCENA</p>
          <h1>{existing ? "Zmień swoją ocenę" : "Oceń grę"}</h1>
          <p className={styles.description}>
            {existing
              ? `Twoja obecna ocena to ${existing.rating}/10. Możesz ją zmienić w dowolnym momencie.`
              : "Wybierz ocenę od 1 do 10. Twoja opinia pomoże innym graczom."}
          </p>
        </div>

        <form action={createReview} className={styles.form}>
          <input type="hidden" name="gameId" value={id} />

          <div className={styles.field}>
            <label htmlFor="rating">Twoja ocena</label>

            <select
              id="rating"
              name="rating"
              required
              defaultValue={existing ? String(existing.rating) : ""}
            >
              <option value="" disabled>
                Wybierz ocenę od 1 do 10
              </option>

              {Array.from({ length: 10 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} / 10
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className={styles.submit}>
            {existing ? "Zapisz nową ocenę →" : "Wystaw ocenę →"}
          </button>
        </form>

        <p className={styles.footer}>
          {existing
            ? "Nowa ocena zastąpi poprzednią."
            : "Aby wystawić ocenę, musisz być zalogowany."}
        </p>
      </section>
    </main>
  );
}
