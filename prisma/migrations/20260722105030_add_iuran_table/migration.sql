-- CreateTable
CREATE TABLE "Iuran" (
    "id" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "bulan" INTEGER NOT NULL,
    "tahun" INTEGER NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "isLunas" BOOLEAN NOT NULL DEFAULT false,
    "tanggalBayar" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Iuran_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Iuran" ADD CONSTRAINT "Iuran_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE CASCADE ON UPDATE CASCADE;
