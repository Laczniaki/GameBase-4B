import "dotenv/config";
import bcrypt from "bcryptjs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { PrismaClient } = require("../src/generated/index.js");

const prisma = new PrismaClient();

const FAKE_USERS_COUNT = 60;
const MIN_RATINGS_PER_GAME = 3;
const MAX_RATINGS_PER_GAME = 25;

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

// Slightly biased toward decent scores so the site looks alive but not fake-perfect.
function randomRating() {
  const roll = Math.random();
  if (roll < 0.10) return randInt(2, 4);
  if (roll < 0.35) return randInt(5, 6);
  if (roll < 0.75) return randInt(7, 8);
  return randInt(9, 10);
}

async function ensureFakeUsers() {
  const passwordHash = await bcrypt.hash("gamebase123", 10);
  const emails = Array.from(
    { length: FAKE_USERS_COUNT },
    (_, i) => `gracz${String(i + 1).padStart(2, "0")}@gamebase.local`
  );

  const existing = await prisma.uzytkownik.findMany({
    where: { email: { in: emails } },
    select: { id: true, email: true },
  });
  const existingByEmail = new Map(existing.map((u) => [u.email, u.id]));

  const missing = emails.filter((e) => !existingByEmail.has(e));
  if (missing.length > 0) {
    await prisma.uzytkownik.createMany({
      data: missing.map((email) => ({
        email,
        haslo: passwordHash,
        rola: "user",
      })),
      skipDuplicates: true,
    });
  }

  const users = await prisma.uzytkownik.findMany({
    where: { email: { in: emails } },
    select: { id: true },
  });

  return users.map((u) => u.id);
}

async function main() {
  const games = await prisma.gra.findMany({ select: { id: true } });
  if (games.length === 0) {
    console.log("Brak gier w bazie. Najpierw zaimportuj/syncuj gry (odpal apkę i wejdź na /gry).");
    return;
  }

  const userIds = await ensureFakeUsers();
  if (userIds.length === 0) {
    console.log("Nie udało się utworzyć użytkowników testowych.");
    return;
  }

  console.log(`Gry w bazie: ${games.length}`);
  console.log(`Użytkownicy testowi: ${userIds.length}`);

  // Build rating rows
  const rows = [];
  for (const game of games) {
    const ratingsCount = randInt(
      MIN_RATINGS_PER_GAME,
      Math.min(MAX_RATINGS_PER_GAME, userIds.length)
    );
    const pickedUsers = pickRandom(userIds, ratingsCount);
    for (const userId of pickedUsers) {
      rows.push({
        graId: game.id,
        uzytkownikId: userId,
        wartosc: randomRating(),
      });
    }
  }

  console.log(`Do dodania (prób): ${rows.length} ocen...`);

  // Insert in chunks to avoid huge queries
  const CHUNK = 2000;
  let insertedTotal = 0;
  for (let i = 0; i < rows.length; i += CHUNK) {
    const chunk = rows.slice(i, i + CHUNK);
    const result = await prisma.ocena.createMany({
      data: chunk,
      skipDuplicates: true,
    });
    insertedTotal += result.count;
    console.log(`  chunk ${Math.floor(i / CHUNK) + 1}: +${result.count}`);
  }

  const totalRatings = await prisma.ocena.count();
  console.log(`Gotowe. Dodano nowych ocen: ${insertedTotal}. Łącznie ocen w bazie: ${totalRatings}.`);
}

main()
  .catch((error) => {
    console.error("Błąd seedowania ocen:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
