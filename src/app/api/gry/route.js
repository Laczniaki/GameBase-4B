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
      select: { id: true, tytul: true, kategoria: true, opis: true },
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

export async function GET() {
    // Sync games from external API into our DB (also ensures DB records exist)
    await syncGamesFromExternalApi(1200);

    const [games, averages] = await Promise.all([
      prisma.gra.findMany({
        orderBy: { id: "desc" },
        select: { id: true, tytul: true, kategoria: true, opis: true },
      }),
      prisma.ocena.groupBy({
        by: ["graId"],
        _avg: { wartosc: true },
        _count: { wartosc: true },
      }),
    ]);

    const averageMap = new Map(
        averages.map((a) => [a.graId, { avg: a._avg.wartosc ?? 0, count: a._count.wartosc ?? 0 }])
    );

    const result = games.map((game) => {
        const stats = averageMap.get(game.id);
        return {
            ...game,
            averageRating: stats?.avg ?? 0,
            ratingsCount: stats?.count ?? 0,
        };
    });

    return NextResponse.json(
        { games: result },
        { status: 200 },
    );
}
