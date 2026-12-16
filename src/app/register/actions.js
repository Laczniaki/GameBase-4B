"use server";

import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";

export async function registerAccount({ email, password }) {
	const hash = await bcrypt.hash(password, 12);
	const user = await prisma.uzytkownik.upsert({
		where: { email },
		update: {
			haslo: hash,
			rola: "user",
		},
		create: {
			email,
			haslo: hash,
			rola: "user",
		},
	});
	return user;
}
