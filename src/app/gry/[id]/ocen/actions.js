import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "../../../../auth";
import prisma from "../../../lib/prisma";

// TODO: Error handling.
// Na razie wszedzie throw'owalem errory, bo tak mieliscie przedtem. Wydaje mi sie jednak ze prosciej
// wam bedzie handlowac na frontendzie te bledy jesli bedziemy zwracali odpowiedzi w stylu:
// `{ success: false, userMessage: "Nieprawidlowe dane formularza." }`. Mozecie to sobie podmienic.

export async function createReview(formData) {
  "use server";

  const session = await auth();
  const user = session?.user;

  if (!user) throw new Error("Musisz byc zalogowany aby wystawiac oceny.");

  const review = await prisma.ocena.findFirst({
    where: { uzytkownikId: Number(user.id) },
  });

  if (review) throw new Error("Jeden uzytkownik nie moze wystawiac wielu ocen tej samej gry!");

  const id = String(formData.get("gameId") || "");
  const rating = Number(formData.get("rating"));
  const opinion = String(formData.get("opinion") || "").trim();

  if (
    !id ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 10 ||
    !opinion
  ) throw new Error("Nieprawidłowe dane formularza.");

  await prisma.ocena.create({
    data: {
      // TODO: keep the opinion here later on (this will require a database migration).
      wartosc: rating,
      graId: Number(id),
      uzytkownikId: Number(user.id),
    },
  });

  revalidatePath(`/gry/${id}`);
  redirect(`/gry/${id}`);
}

export async function getReviews(id) {
  const dbReviews = await prisma.ocena.findMany({
    where: { graId: Number(id) },
  });
  return dbReviews.map((review) => ({
    opinion: "",
    rating: review.wartosc,
  }));
}
