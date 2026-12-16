"use client";

import styles from "./game.module.css";

export default function Error({ reset }) {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <div
          style={{
            padding: "40px 24px",
            background: "#fff",
            borderRadius: 18,
            border: "1px solid #fecaca",
            textAlign: "center",
          }}
        >
          <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#1e293b" }}>
            Coś poszło nie tak
          </p>
          <p style={{ margin: "10px 0 20px", color: "#64748b" }}>
            Nie udało się załadować tej strony.
          </p>
          <button
            onClick={() => reset()}
            style={{
              padding: "12px 20px",
              borderRadius: 10,
              border: "none",
              background: "#3977d5",
              color: "#fff",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Spróbuj ponownie
          </button>
        </div>
      </section>
    </main>
  );
}
