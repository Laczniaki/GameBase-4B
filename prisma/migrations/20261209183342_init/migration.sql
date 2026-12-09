-- CreateTable
CREATE TABLE "Uzytkownik" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "haslo" TEXT NOT NULL,

    CONSTRAINT "Uzytkownik_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Gra" (
    "id" SERIAL NOT NULL,
    "tytul" TEXT NOT NULL,
    "kategoria" TEXT NOT NULL,
    "opis" TEXT NOT NULL,

    CONSTRAINT "Gra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ocena" (
    "id" SERIAL NOT NULL,
    "wartosc" INTEGER NOT NULL,
    "graId" INTEGER NOT NULL,
    "uzytkownikId" INTEGER NOT NULL,

    CONSTRAINT "Ocena_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Uzytkownik_email_key" ON "Uzytkownik"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Ocena_graId_uzytkownikId_key" ON "Ocena"("graId", "uzytkownikId");

-- AddForeignKey
ALTER TABLE "Ocena" ADD CONSTRAINT "Ocena_graId_fkey" FOREIGN KEY ("graId") REFERENCES "Gra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ocena" ADD CONSTRAINT "Ocena_uzytkownikId_fkey" FOREIGN KEY ("uzytkownikId") REFERENCES "Uzytkownik"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
