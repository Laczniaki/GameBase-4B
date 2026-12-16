import Link from "next/link";
import prisma from "./lib/prisma";
import { syncGamesFromExternalApi } from "./lib/externalGames";
import styles from "./home.module.css";

export const dynamic = "force-dynamic";


async function getGames() {
  try {
    const [games, averages] = await Promise.all([
      prisma.gra.findMany({
        orderBy: { id: "desc" },
        select: { id: true, tytul: true, kategoria: true, opis: true },
      }),
      prisma.ocena.groupBy({
        by: ["graId"],
        _avg: { wartosc: true },
        _count: { wartosc: true },
      }),
    ]);

    const avgMap = new Map(
      averages.map((a) => [a.graId, { avg: a._avg.wartosc ?? 0, count: a._count.wartosc ?? 0 }])
    );

    return games.map((game) => {
      const stats = avgMap.get(game.id);
      return {
        ...game,
        averageRating: stats?.avg ?? 0,
        ratingsCount: stats?.count ?? 0,
      };
    });
  } catch (error) {
    console.error("Nie udało się pobrać gier na stronę główną:", error);
    return [];
  }
}

function formatRating(value) {
  if (!value) return "Brak ocen";
  return `${value.toFixed(1)} / 10`;
}

export default async function Home() {
  await syncGamesFromExternalApi(1200);
  const games = await getGames();
  const featured = [...games]
    .sort((a, b) => b.averageRating - a.averageRating || b.ratingsCount - a.ratingsCount)
    .slice(0, 3);
  const categories = [...new Set(games.map((g) => g.kategoria).filter(Boolean))].slice(0, 6);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={`container-page ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>TWOJA BAZA GIER</p>
            <h1 className={styles.title}>
              Odkrywaj gry.
              <br />
              <span>Oceniaj. Polecaj.</span>
            </h1>
            <p className={styles.lead}>
              GameBase to miejsce, w którym znajdziesz gry dodane przez społeczność,
              sprawdzisz średnie oceny i podzielisz się własną opinią.
            </p>
            <div className={styles.heroActions}>
              <Link href="/gry" className={styles.buttonPrimary}>
                Przeglądaj katalog
              </Link>
              <Link href="/panel" className={styles.buttonSecondary}>
                Dodaj grę
              </Link>
            </div>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <strong>{games.length}</strong>
                <span>gier w bazie</span>
              </div>
              <div className={styles.stat}>
                <strong>{categories.length}</strong>
                <span>kategorii</span>
              </div>
              <div className={styles.stat}>
                <strong>{games.reduce((s, g) => s + g.ratingsCount, 0)}</strong>
                <span>wystawionych ocen</span>
              </div>
            </div>
          </div>

          <div className={styles.heroPanel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelDot} />
              <span className={styles.panelLabel}>Polecane przez graczy</span>
            </div>
            {featured.length > 0 ? (
              <ul className={styles.featuredList}>
                {featured.map((game, index) => (
                  <li key={game.id}>
                    <Link href={`/gry/${game.id}`} className={styles.featuredItem}>
                      <span className={styles.featuredRank}>#{index + 1}</span>
                      <div className={styles.featuredMeta}>
                        <strong>{game.tytul}</strong>
                        <span>{game.kategoria}</span>
                      </div>
                      <span className={styles.featuredScore}>
                        ★ {game.averageRating ? game.averageRating.toFixed(1) : "—"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={styles.emptyPanel}>
                <p className={styles.emptyPanelTitle}>Brak gier w bazie</p>
                <p className={styles.emptyPanelText}>
                  Dodaj pierwszą grę w panelu, aby zacząć budować katalog.
                </p>
                <Link href="/panel" className={styles.panelCta}>
                  Przejdź do panelu →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container-page">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>KATALOG</p>
              <h2 className={styles.sectionTitle}>Ostatnio dodane gry</h2>
              <p className={styles.sectionLead}>
                Lista jest pobierana na żywo z bazy danych.
              </p>
            </div>
            <div style={{display:'flex', gap:'18px', alignItems:'center', flexWrap:'wrap'}}>
              <Link href="/top" className={styles.seeAll}>
                Top 10 →
              </Link>
              <Link href="/gry" className={styles.seeAll}>
                Zobacz wszystkie →
              </Link>
            </div>
          </div>

          {games.length > 0 ? (
            <div className={styles.grid}>
              {games.slice(0, 6).map((game) => (
                <Link href={`/gry/${game.id}`} key={game.id} className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.category}>{game.kategoria || "Inne"}</span>
                    <span className={styles.ratingBadge}>
                      ★ {game.averageRating ? game.averageRating.toFixed(1) : "—"}
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{game.tytul}</h3>
                  <p className={styles.cardDesc}>
                    {game.opis || "Brak opisu dla tej gry."}
                  </p>
                  <div className={styles.cardFooter}>
                    <span className={styles.ratingCount}>
                      {game.ratingsCount} {game.ratingsCount === 1 ? "ocena" : "ocen"}
                    </span>
                    <span className={styles.cardLink}>Zobacz szczegóły</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>🎮</div>
              <h3>Nie udało się wczytać gier lub baza jest pusta</h3>
              <p>
                Upewnij się, że baza danych jest uruchomiona i zawiera rekordy w tabeli gier.
                Możesz też dodać grę ręcznie z poziomu panelu.
              </p>
              <Link href="/panel" className={styles.buttonPrimary}>
                Dodaj pierwszą grę
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
