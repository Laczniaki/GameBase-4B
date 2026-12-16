import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma.js";

export async function GET(request, { params }) {
    const { id } = await params;;
    const idInt = Number(id);

    if (!Number.isInteger(idInt) || idInt <= 0) {
        return NextResponse.json(
            { error: "Invalid game ID." },
            { status: 400 },
        );
    }

    const game = await prisma.gra.findUnique({
        where: { id: idInt },
    });

    if (!game)
        return NextResponse.json(
            { error: "Game not found." },
            { status: 404 },
        );

    const averages = await prisma.ocena.groupBy({
        by: ["graId"],
        _avg: { wartosc: true },
    });
    const averageMap = new Map(
        averages.map((a) => [a.graId, a._avg.wartosc])
    );
    const result = {
        ...game,
        averageRating: averageMap.get(game.id) ?? 0,
    };

    return NextResponse.json(
        { game: result },
        { status: 200 },
    );
}
