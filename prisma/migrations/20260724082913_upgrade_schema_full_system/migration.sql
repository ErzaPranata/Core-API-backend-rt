-- CreateEnum
CREATE TYPE "JenisTransaksiKas" AS ENUM ('PEMASUKAN', 'PENGELUARAN');

-- CreateEnum
CREATE TYPE "StatusPinjam" AS ENUM ('DIPINJAM', 'DIKEMBALIKAN', 'TERLAMBAT');

-- AlterTable
ALTER TABLE "Warga" ADD COLUMN     "jenisKelamin" TEXT,
ADD COLUMN     "kartuKeluargaId" TEXT,
ADD COLUMN     "statusKawin" TEXT,
ADD COLUMN     "statusWarga" TEXT NOT NULL DEFAULT 'Tetap',
ADD COLUMN     "tglLahir" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "KartuKeluarga" (
    "id" TEXT NOT NULL,
    "nomorKK" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KartuKeluarga_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KasRT" (
    "id" TEXT NOT NULL,
    "jenis" "JenisTransaksiKas" NOT NULL,
    "kategori" TEXT NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "keterangan" TEXT NOT NULL,
    "rekening" TEXT NOT NULL DEFAULT 'TUNAI',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "KasRT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Inventaris" (
    "id" TEXT NOT NULL,
    "namaBarang" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "kondisi" TEXT NOT NULL,
    "fotoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Inventaris_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PeminjamanBarang" (
    "id" TEXT NOT NULL,
    "inventarisId" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "tglPinjam" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rencanaKembali" TIMESTAMP(3) NOT NULL,
    "status" "StatusPinjam" NOT NULL DEFAULT 'DIPINJAM',

    CONSTRAINT "PeminjamanBarang_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NotulenRapat" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "moderator" TEXT NOT NULL,
    "tempat" TEXT NOT NULL,
    "isi" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NotulenRapat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Polling" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'AKTIF',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Polling_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PollingOption" (
    "id" TEXT NOT NULL,
    "pollingId" TEXT NOT NULL,
    "teks" TEXT NOT NULL,

    CONSTRAINT "PollingOption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PollingVote" (
    "id" TEXT NOT NULL,
    "pollingId" TEXT NOT NULL,
    "optionId" TEXT NOT NULL,
    "wargaId" TEXT NOT NULL,

    CONSTRAINT "PollingVote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PengaturanRT" (
    "id" TEXT NOT NULL DEFAULT '1',
    "namaRt" TEXT NOT NULL DEFAULT 'RT 003',
    "namaRw" TEXT NOT NULL DEFAULT 'RW 003',
    "kelurahan" TEXT NOT NULL DEFAULT 'Kebontemu',
    "kecamatan" TEXT NOT NULL DEFAULT 'Purwodadi',
    "kota" TEXT NOT NULL DEFAULT 'Grobogan',
    "provinsi" TEXT NOT NULL DEFAULT 'Jawa Tengah',
    "kodePos" TEXT NOT NULL DEFAULT '58211',
    "noTelepon" TEXT,
    "alamat" TEXT,
    "logoUrl" TEXT,
    "youtubeApiKey" TEXT,
    "ketuaRtNama" TEXT,
    "sekretarisNama" TEXT,
    "bendaharaNama" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PengaturanRT_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "KartuKeluarga_nomorKK_key" ON "KartuKeluarga"("nomorKK");

-- CreateIndex
CREATE UNIQUE INDEX "PollingVote_pollingId_wargaId_key" ON "PollingVote"("pollingId", "wargaId");

-- AddForeignKey
ALTER TABLE "Warga" ADD CONSTRAINT "Warga_kartuKeluargaId_fkey" FOREIGN KEY ("kartuKeluargaId") REFERENCES "KartuKeluarga"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PeminjamanBarang" ADD CONSTRAINT "PeminjamanBarang_inventarisId_fkey" FOREIGN KEY ("inventarisId") REFERENCES "Inventaris"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PeminjamanBarang" ADD CONSTRAINT "PeminjamanBarang_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PollingOption" ADD CONSTRAINT "PollingOption_pollingId_fkey" FOREIGN KEY ("pollingId") REFERENCES "Polling"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PollingVote" ADD CONSTRAINT "PollingVote_pollingId_fkey" FOREIGN KEY ("pollingId") REFERENCES "Polling"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PollingVote" ADD CONSTRAINT "PollingVote_optionId_fkey" FOREIGN KEY ("optionId") REFERENCES "PollingOption"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PollingVote" ADD CONSTRAINT "PollingVote_wargaId_fkey" FOREIGN KEY ("wargaId") REFERENCES "Warga"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
