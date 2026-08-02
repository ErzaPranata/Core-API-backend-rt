-- CreateEnum
CREATE TYPE "StatusTamu" AS ENUM ('MASUK', 'KELUAR');

-- CreateTable
CREATE TABLE "BukuTamu" (
    "id" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "namaTamu" TEXT NOT NULL,
    "keperluan" TEXT NOT NULL,
    "nomorKTP" TEXT,
    "status" "StatusTamu" NOT NULL DEFAULT 'MASUK',
    "jamMasuk" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "jamKeluar" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BukuTamu_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "BukuTamu" ADD CONSTRAINT "BukuTamu_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE CASCADE ON UPDATE CASCADE;
