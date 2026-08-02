-- CreateEnum
CREATE TYPE "JenisTabungan" AS ENUM ('SETOR', 'TARIK');

-- CreateEnum
CREATE TYPE "StatusPengajuanPinjaman" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'LUNAS');

-- CreateTable
CREATE TABLE "TabunganWarga" (
    "id" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "saldo" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TabunganWarga_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransaksiTabungan" (
    "id" TEXT NOT NULL,
    "tabunganId" TEXT NOT NULL,
    "jenis" "JenisTabungan" NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "keterangan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TransaksiTabungan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ArisanRT" (
    "id" TEXT NOT NULL,
    "namaArisan" TEXT NOT NULL,
    "nominalIuran" DOUBLE PRECISION NOT NULL,
    "periode" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'AKTIF',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ArisanRT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PesertaArisan" (
    "id" TEXT NOT NULL,
    "arisanId" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "isPemenang" BOOLEAN NOT NULL DEFAULT false,
    "tglMenang" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PesertaArisan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pinjaman" (
    "id" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "tenorBulan" INTEGER NOT NULL,
    "sisaPinjaman" DOUBLE PRECISION NOT NULL,
    "status" "StatusPengajuanPinjaman" NOT NULL DEFAULT 'PENDING',
    "keterangan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pinjaman_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AngsuranPinjaman" (
    "id" TEXT NOT NULL,
    "pinjamanId" TEXT NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AngsuranPinjaman_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UmkmWarga" (
    "id" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "namaUsaha" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "deskripsi" TEXT,
    "kontakWa" TEXT,
    "status" TEXT NOT NULL DEFAULT 'AKTIF',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UmkmWarga_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BansosWarga" (
    "id" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "jenisBansos" TEXT NOT NULL,
    "tahun" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'AKTIF',
    "keterangan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BansosWarga_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KegiatanRT" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "tglKegiatan" TIMESTAMP(3) NOT NULL,
    "jamMulai" TEXT NOT NULL,
    "jamSelesai" TEXT,
    "lokasi" TEXT NOT NULL,
    "deskripsi" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "KegiatanRT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StrukturOrganisasi" (
    "id" TEXT NOT NULL,
    "jabatan" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "fotoUrl" TEXT,
    "noHp" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StrukturOrganisasi_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TabunganWarga_wargaId_key" ON "TabunganWarga"("wargaId");

-- AddForeignKey
ALTER TABLE "TabunganWarga" ADD CONSTRAINT "TabunganWarga_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransaksiTabungan" ADD CONSTRAINT "TransaksiTabungan_tabunganId_fkey" FOREIGN KEY ("tabunganId") REFERENCES "TabunganWarga"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PesertaArisan" ADD CONSTRAINT "PesertaArisan_arisanId_fkey" FOREIGN KEY ("arisanId") REFERENCES "ArisanRT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PesertaArisan" ADD CONSTRAINT "PesertaArisan_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pinjaman" ADD CONSTRAINT "Pinjaman_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AngsuranPinjaman" ADD CONSTRAINT "AngsuranPinjaman_pinjamanId_fkey" FOREIGN KEY ("pinjamanId") REFERENCES "Pinjaman"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UmkmWarga" ADD CONSTRAINT "UmkmWarga_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BansosWarga" ADD CONSTRAINT "BansosWarga_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE CASCADE ON UPDATE CASCADE;
