import "dotenv/config";
import prisma from "../src/app/lib/prisma.js";
import { GRY_DATA } from "../baza dancyh.mjs";

try {
  for (const gra of GRY_DATA) {
    const istnieje = await prisma.gra.findFirst({
      where: {
        tytul: gra.tytul,
        kategoria: gra.kategoria,
      },
    });

    if (istnieje) {
      await prisma.gra.update({
        where: { id: istnieje.id },
        data: {
          tytul: gra.tytul,
          kategoria: gra.kategoria,
          opis: gra.opis,
        },
      });
    } else {
      await prisma.gra.create({
        data: {
          tytul: gra.tytul,
          kategoria: gra.kategoria,
          opis: gra.opis,
        },
      });
    }
  }

  console.log(`Zaimportowano ${GRY_DATA.length} gier.`);
} catch (error) {
  console.error("Nie udało się zaimportować gier:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
