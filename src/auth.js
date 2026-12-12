import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "./app/lib/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },

  providers: [
    Credentials({
      name: "Email i hasło",

      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Hasło", type: "password" },
      },

      async authorize(credentials) {
        if (
          typeof credentials?.email !== "string" ||
          typeof credentials?.password !== "string"
        ) {
          return null;
        }

        const email = credentials.email.trim().toLowerCase();
        const password = credentials.password;

        try {
          const users = await prisma.uzytkownik.findMany({
            select: {
              id: true,
              email: true,
            },
          });

          console.log("[AUTH] Szukany email:", email);
          console.log("[AUTH] Emaile w bazie:", users);

          const user = await prisma.uzytkownik.findUnique({
            where: { email },
          });

          if (!user) {
            console.log("[AUTH] Nie znaleziono użytkownika");
            return null;
          }

          const poprawneHaslo = await bcrypt.compare(
            password,
            user.haslo
          );

          console.log("[AUTH] Hasło poprawne:", poprawneHaslo);

          if (!poprawneHaslo) return null;

          return {
            id: String(user.id),
            email: user.email,
            rola: user.rola,
          };
        } catch (error) {
          console.error("[AUTH] Błąd logowania:", error);
          throw error;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.rola = user.rola;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.rola = token.rola;
      }

      return session;
    },
  },
});