
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Tymczasowa baza ocen
const store =
  globalThis.__mockReviews ??
  (globalThis.__mockReviews = new Map());

export async function createReview(formData) {
  "use server";

  const id = String(formData.get("gameId") || "");
  const rating = Number(formData.get("rating"));
  const opinion = String(formData.get("opinion") || "").trim();

  if (
    !id ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 10 ||
    !opinion
  ) {
    throw new Error("Nieprawidłowe dane formularza.");
  }

  const reviews = store.get(id) || [];

  store.set(id, [
    ...reviews,
    {
      rating,
      opinion,
      createdAt: new Date().toISOString()
    }
  ]);

  revalidatePath(`/gry/${id}`);
  redirect(`/gry/${id}`);
}

export async function getReviews(id) {
  return store.get(String(id)) || [];
}
