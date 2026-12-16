import styles from "./game.module.css";

export default function Loading() {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <div
          style={{
            padding: "48px 24px",
            background: "#fff",
            borderRadius: 18,
            border: "1px solid #e6edf5",
            color: "#64748b",
            textAlign: "center",
            fontWeight: 600,
          }}
        >
          Ładowanie gry...
        </div>
      </section>
    </main>
  );
}
