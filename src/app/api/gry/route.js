import { NextResponse } from "next/server";
import { auth } from '../../../auth'
import prisma from "../../lib/prisma.js";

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
    const id = request.nextUrl.searchParams.get("id");
    const idSpecified = id !== null;

    if (idSpecified) {
        const game = await prisma.gra.findUnique({
            where: { id: Number(id) },
        });

        if (!game)
            return NextResponse.json(
                { error: "Game not found." },
                { status: 404 },
            );

        return NextResponse.json(
            { game },
            { status: 200 },
        );
    }

    const games = await prisma.gra.findMany();
    return NextResponse.json(
        { games },
        { status: 200 },
    );
}
