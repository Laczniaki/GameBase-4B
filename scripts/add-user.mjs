import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import bcrypt from "bcryptjs";
import prisma from "../src/app/lib/prisma.js";

const rl = createInterface({ input: stdin, output: stdout });

try {
  const email = await rl.question("Email użytkownika: ");
  const haslo = await rl.question("Hasło użytkownika: ");
  const rola = await rl.question("Rola (user/admin): ");

  if (!email || !haslo || !["user", "admin"].includes(rola)) {
    throw new Error("Nieprawidłowe dane.");
  }

  const hash = await bcrypt.hash(haslo, 12);

  const uzytkownik = await prisma.uzytkownik.upsert({
    where: { email },
    update: {
      haslo: hash,
      rola,
    },
    create: {
      email,
      haslo: hash,
      rola,
    },
  });

  console.log("Użytkownik zapisany:", uzytkownik.email);
} catch (error) {
  console.error("Błąd:", error.message);
  process.exitCode = 1;
} finally {
  rl.close();
  await prisma.$disconnect();
}
