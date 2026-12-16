import { NextResponse } from "next/server";
import { auth } from '../../../auth'
import prisma from "../../lib/prisma.js";
import { syncGamesFromExternalApi } from "../../lib/externalGames.js";

export async function POST(request) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { error: "Brak autoryzacji." },
        { status: 401 }
      );
    }

    if (session.user.rola !== "admin") {
      return NextResponse.json(
        { error: "Brak uprawnień." },
        { status: 403 }
      );
    }

    const { title, category, desc } = await request.json();

    if (!title?.trim() || !category?.trim() || !desc?.trim()) {
      return NextResponse.json(
        { error: "Uzupełnij wszystkie pola." },
        { status: 400 }
      );
    }

    const gra = await prisma.gra.create({
      data: {
        tytul: title.trim(),
        kategoria: category,
        opis: desc.trim(),
      },
    });

    return NextResponse.json(gra, { status: 201 });
  } catch (error) {
    console.error("Błąd dodawania gry:", error);

    return NextResponse.json(
      { error: "Wystąpił błąd serwera." },
      { status: 500 }
    );
  }
}

export async function GET(request) {
    // Sync games from external API into our DB (also ensures DB records exist)
    await syncGamesFromExternalApi(1200);

    const games = await prisma.gra.findMany({ orderBy: { id: "desc" } });
    const averages = await prisma.ocena.groupBy({
        by: ["graId"],
        _avg: { wartosc: true },
    });

    const averageMap = new Map(
        averages.map((a) => [a.graId, a._avg.wartosc])
    );
    const result = games.map((game) => ({
        ...game,
        averageRating: averageMap.get(game.id) ?? 0,
    }));

    return NextResponse.json(
        { games: result },
        { status: 200 },
    );
}
