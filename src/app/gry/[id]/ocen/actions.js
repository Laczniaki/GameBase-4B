import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "../../../../auth";
import prisma from "../../../lib/prisma";

export async function createReview(formData) {
  "use server";

  const session = await auth();
  const user = session?.user;

  if (!user) throw new Error("Musisz być zalogowany, aby wystawić ocenę.");

  const id = Number(formData.get("gameId"));
  const rating = Number(formData.get("rating"));

  if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(rating) || rating < 1 || rating > 10) {
    throw new Error("Nieprawidłowe dane formularza.");
  }

  const userId = Number(user.id);

  const existing = await prisma.ocena.findFirst({
    where: { uzytkownikId: userId, graId: id },
  });

  if (existing) {
    await prisma.ocena.update({
      where: { id: existing.id },
      data: { wartosc: rating },
    });
  } else {
    await prisma.ocena.create({
      data: {
        wartosc: rating,
        graId: id,
        uzytkownikId: userId,
      },
    });
  }

  revalidatePath(`/gry/${id}`);
  revalidatePath("/gry");
  revalidatePath("/");
  redirect(`/gry/${id}`);
}

export async function getReviews(id) {
  const gameId = Number(id);
  if (!Number.isInteger(gameId) || gameId <= 0) return [];

  const dbReviews = await prisma.ocena.findMany({
    where: { graId: gameId },
    orderBy: { id: "desc" },
  });

  return dbReviews.map((review) => ({
    rating: review.wartosc,
    userId: review.uzytkownikId,
  }));
}

export async function getUserReview(gameId) {
  const session = await auth();
  const user = session?.user;
  if (!user) return null;

  const gId = Number(gameId);
  const uId = Number(user.id);
  if (!Number.isInteger(gId) || !Number.isInteger(uId)) return null;

  const review = await prisma.ocena.findFirst({
    where: { graId: gId, uzytkownikId: uId },
  });

  if (!review) return null;
  return { rating: review.wartosc };
}
