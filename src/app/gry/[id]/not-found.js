import Link from "next/link";
import styles from "./game.module.css";

export default function NotFound() {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <div
          style={{
            padding: "48px 24px",
            background: "#fff",
            borderRadius: 18,
            border: "1px solid #dce5f0",
            textAlign: "center",
          }}
        >
          <p style={{ margin: 0, fontSize: 28, fontWeight: 800, color: "#1e293b" }}>
            Nie znaleziono gry
          </p>
          <p style={{ margin: "12px 0 22px", color: "#64748b" }}>
            Gra o podanym identyfikatorze nie istnieje lub została usunięta.
          </p>
          <Link
            href="/gry"
            style={{
              display: "inline-flex",
              padding: "12px 20px",
              borderRadius: 10,
              background: "#3977d5",
              color: "#fff",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Wróć do listy gier
          </Link>
        </div>
      </section>
    </main>
  );
}
