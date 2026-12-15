
import { createReview } from "./actions";
import styles from "./review.module.css";

export default async function ReviewPage({ params }) {
  const { id } = await params;

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <a href={`/gry/${id}`} className={styles.back}>
          ← Powrót do gry
        </a>

        <div className={styles.header}>
          <span className={styles.icon}>★</span>
          <p className={styles.subtitle}>TWOJA OPINIA MA ZNACZENIE</p>
          <h1>Oceń grę</h1>
          <p className={styles.description}>
            Podziel się swoją opinią i pomóż innym
            użytkownikom wybrać grę.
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
              defaultValue=""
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

          <div className={styles.field}>
            <label htmlFor="opinion">Twoja opinia</label>

            <textarea
              id="opinion"
              name="opinion"
              placeholder="Co podobało Ci się w grze? Co można poprawić?"
              rows={5}
              maxLength={1000}
              required
            />
          </div>

          <button type="submit" className={styles.submit}>
            Opublikuj ocenę →
          </button>
        </form>

        <p className={styles.footer}>
          Dziękujemy za podzielenie się opinią!
        </p>
      </section>
    </main>
  );
}
