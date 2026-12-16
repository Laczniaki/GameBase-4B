import { NextResponse } from "next/server";
import { auth } from "../../../auth";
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

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

export async function GET(request) {
  try {
    // Sync games from external API into our DB (throttled inside)
    await syncGamesFromExternalApi(1200);

    const { searchParams } = new URL(request.url);
    const page = clamp(parseInt(searchParams.get("page") || "1", 10) || 1, 1, 100000);
    const pageSize = clamp(parseInt(searchParams.get("pageSize") || "18", 10) || 18, 1, 60);
    const q = (searchParams.get("q") || "").trim();
    const category = (searchParams.get("category") || "").trim();
    const sort = (searchParams.get("sort") || "newest").trim();

    const where = {};
    if (category && category !== "Wszystkie") {
      where.kategoria = category;
    }
    if (q) {
      where.OR = [
        { tytul: { contains: q, mode: "insensitive" } },
        { opis: { contains: q, mode: "insensitive" } },
        { kategoria: { contains: q, mode: "insensitive" } },
      ];
    }

    const total = await prisma.gra.count({ where });
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = clamp(page, 1, totalPages);
    const skip = (safePage - 1) * pageSize;

    let games = [];

    if (sort === "rating") {
      // Sort by average rating (desc), then ratings count, then id desc.
      // Use raw SQL for efficient DB-side ordering + pagination.
      const conditions = [];
      const params = [];
      if (category && category !== "Wszystkie") {
        params.push(category);
        conditions.push(`g."kategoria" = $${params.length}`);
      }
      if (q) {
        params.push(`%${q}%`);
        const p = `$${params.length}`;
        conditions.push(`(g."tytul" ILIKE ${p} OR g."opis" ILIKE ${p} OR g."kategoria" ILIKE ${p})`);
      }
      const whereSql = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
      params.push(pageSize);
      const limitParam = `$${params.length}`;
      params.push(skip);
      const offsetParam = `$${params.length}`;

      const rows = await prisma.$queryRawUnsafe(
        `
        SELECT
          g."id",
          g."tytul",
          g."kategoria",
          g."opis",
          COALESCE(AVG(o."wartosc"), 0)::float AS "averageRating",
          COUNT(o."id")::int AS "ratingsCount"
        FROM "Gra" g
        LEFT JOIN "Ocena" o ON o."graId" = g."id"
        ${whereSql}
        GROUP BY g."id", g."tytul", g."kategoria", g."opis"
        ORDER BY "averageRating" DESC, "ratingsCount" DESC, g."id" DESC
        LIMIT ${limitParam} OFFSET ${offsetParam}
        `,
        ...params
      );

      games = rows.map((r) => ({
        id: r.id,
        tytul: r.tytul,
        kategoria: r.kategoria,
        opis: r.opis,
        averageRating: Number(r.averageRating) || 0,
        ratingsCount: Number(r.ratingsCount) || 0,
      }));
    } else {
      const orderBy =
        sort === "title"
          ? [{ tytul: "asc" }]
          : [{ id: "desc" }];

      const pageGames = await prisma.gra.findMany({
        where,
        orderBy,
        skip,
        take: pageSize,
        select: { id: true, tytul: true, kategoria: true, opis: true },
      });

      const ids = pageGames.map((g) => g.id);
      const averages = ids.length
        ? await prisma.ocena.groupBy({
            by: ["graId"],
            where: { graId: { in: ids } },
            _avg: { wartosc: true },
            _count: { wartosc: true },
          })
        : [];

      const averageMap = new Map(
        averages.map((a) => [a.graId, { avg: a._avg.wartosc ?? 0, count: a._count.wartosc ?? 0 }])
      );

      games = pageGames.map((game) => {
        const stats = averageMap.get(game.id);
        return {
          ...game,
          averageRating: stats?.avg ?? 0,
          ratingsCount: stats?.count ?? 0,
        };
      });
    }

    return NextResponse.json(
      {
        games,
        pagination: {
          page: safePage,
          pageSize,
          total,
          totalPages,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Błąd pobierania gier:", error);
    return NextResponse.json(
      { error: "Wystąpił błąd serwera." },
      { status: 500 }
    );
  }
}
