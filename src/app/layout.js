import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { auth, signOut } from "../auth";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "GameBase",
  description: "Platforma do odkrywania i oceniania gier.",
};

export default async function RootLayout({ children }) {
  const session = await auth().catch(() => null);
  const user = session?.user;

  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="site-header">
          <div className="container-page site-header-inner">
            <Link href="/" className="brand" aria-label="GameBase strona główna">
              <span className="brand-mark">G</span>
              <span>
                Game<span>Base</span>
              </span>
            </Link>

            <nav className="nav-links" aria-label="Główna nawigacja">
              <Link href="/gry" className="nav-link">
                Katalog gier
              </Link>
              <Link href="/top" className="nav-link">
                Top 10
              </Link>

              {user ? (
                <>
                  <span className="user-badge" title={user.email || "Zalogowany"}>
                    <span className="user-dot" aria-hidden="true" />
                    <span className="user-email">{user.email}</span>
                  </span>
                  <form action={handleSignOut} className="logout-form">
                    <button type="submit" className="nav-link nav-button">
                      Wyloguj
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <span className="user-badge muted">
                    <span className="user-dot offline" aria-hidden="true" />
                    <span className="user-email">Niezalogowany</span>
                  </span>
                  <Link href="/login" className="nav-link">
                    Logowanie
                  </Link>
                  <Link href="/register" className="nav-link primary">
                    Załóż konto
                  </Link>
                </>
              )}
            </nav>
          </div>
        </header>

        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {children}
        </div>

        <footer className="site-footer">
          <div className="container-page site-footer-inner">
            <span>© 2026 GameBase. Miejsce na Twoje opinie o grach.</span>
            <span>Odkrywaj, oceniaj, polecaj.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
