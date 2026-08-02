-- CreateEnum
CREATE TYPE "StatusSurat" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "SuratPengantar" (
    "id" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "jenisSurat" TEXT NOT NULL,
    "keperluan" TEXT NOT NULL,
    "status" "StatusSurat" NOT NULL DEFAULT 'PENDING',
    "catatan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SuratPengantar_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SuratPengantar" ADD CONSTRAINT "SuratPengantar_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE CASCADE ON UPDATE CASCADE;
