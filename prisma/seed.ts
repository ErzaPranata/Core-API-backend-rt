import {
  JenisTabungan,
  JenisTransaksiKas,
  PrismaClient,
  Role,
  StatusLaporan,
  StatusPengajuanPinjaman,
  StatusSurat,
  StatusTamu,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Memulai seeding database RT Pintar Complete Extended System...');

  // 1. Clean Up Database
  await prisma.pollingVote.deleteMany();
  await prisma.pollingOption.deleteMany();
  await prisma.polling.deleteMany();
  await prisma.peminjamanBarang.deleteMany();
  await prisma.inventaris.deleteMany();
  await prisma.transaksiTabungan.deleteMany();
  await prisma.tabunganWarga.deleteMany();
  await prisma.pesertaArisan.deleteMany();
  await prisma.arisanRT.deleteMany();
  await prisma.angsuranPinjaman.deleteMany();
  await prisma.pinjaman.deleteMany();
  await prisma.umkmWarga.deleteMany();
  await prisma.bansosWarga.deleteMany();
  await prisma.kegiatanRT.deleteMany();
  await prisma.notulenRapat.deleteMany();
  await prisma.strukturOrganisasi.deleteMany();
  await prisma.kasRT.deleteMany();
  await prisma.bukuTamu.deleteMany();
  await prisma.laporan.deleteMany();
  await prisma.suratPengantar.deleteMany();
  await prisma.iuran.deleteMany();
  await prisma.pengumuman.deleteMany();
  await prisma.warga.deleteMany();
  await prisma.user.deleteMany();
  await prisma.pengaturanRT.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  // 2. Config & Struktur Organisasi
  await prisma.pengaturanRT.create({
    data: {
      id: '1',
      namaRt: 'RT 003',
      namaRw: 'RW 003',
      kelurahan: 'Kebontemu',
      kecamatan: 'Purwodadi',
      kota: 'Grobogan',
      provinsi: 'Jawa Tengah',
      ketuaRtNama: 'Pak Bambang',
      sekretarisNama: 'Ibu Wulandari',
      bendaharaNama: 'Ibu Ani',
    },
  });

  await prisma.strukturOrganisasi.createMany({
    data: [
      { jabatan: 'Ketua RT', nama: 'Pak Bambang', noHp: '081211112222' },
      { jabatan: 'Sekretaris', nama: 'Ibu Wulandari', noHp: '081233334444' },
      { jabatan: 'Bendahara', nama: 'Ibu Ani', noHp: '081255556666' },
      { jabatan: 'Komandan Satpam', nama: 'Pak Tejo', noHp: '081277779999' },
    ],
  });

  // 3. User & Profile Warga Full Roles
  // 3a. Ketua RT
  const ketuaRtUser = await prisma.user.create({
    data: {
      email: 'rt@gmail.com',
      password: passwordHash,
      role: Role.KETUA_RT,
      warga: {
        create: {
          nik: '3201000000000001',
          namaLengkap: 'Pak Bambang (Ketua RT)',
          noHp: '081211112222',
          nomorRumah: 'A-01',
          jenisKelamin: 'L',
        },
      },
    },
    include: { warga: true },
  });

  // 3b. Bendahara
  const bendaharaUser = await prisma.user.create({
    data: {
      email: 'bendahara@gmail.com',
      password: passwordHash,
      role: Role.BENDAHARA,
      warga: {
        create: {
          nik: '3201000000000002',
          namaLengkap: 'Ibu Ani (Bendahara)',
          noHp: '081255556666',
          nomorRumah: 'A-02',
          jenisKelamin: 'P',
        },
      },
    },
    include: { warga: true },
  });

  // 3c. Sekretaris
  const sekretarisUser = await prisma.user.create({
    data: {
      email: 'sekretaris@gmail.com',
      password: passwordHash,
      role: Role.KETUA_RT,
      warga: {
        create: {
          nik: '3201000000000003',
          namaLengkap: 'Ibu Wulandari (Sekretaris)',
          noHp: '081233334444',
          nomorRumah: 'A-03',
          jenisKelamin: 'P',
        },
      },
    },
    include: { warga: true },
  });

  // 3d. Satpam
  const satpamUser = await prisma.user.create({
    data: {
      email: 'satpam@gmail.com',
      password: passwordHash,
      role: Role.SATPAM,
      warga: {
        create: {
          nik: '3201000000000004',
          namaLengkap: 'Pak Tejo (Satpam)',
          noHp: '081277779999',
          nomorRumah: 'POS-01',
          jenisKelamin: 'L',
        },
      },
    },
    include: { warga: true },
  });

  // 3e. Warga - Budi Santoso
  const wargaBudi = await prisma.user.create({
    data: {
      email: 'budi@gmail.com',
      password: passwordHash,
      role: Role.WARGA,
      warga: {
        create: {
          nik: '3201000000000005',
          namaLengkap: 'Budi Santoso',
          noHp: '081277778888',
          nomorRumah: 'B-12',
          jenisKelamin: 'L',
        },
      },
    },
    include: { warga: true },
  });

  // 3f. Warga - Siti Rahmawati
  const wargaSiti = await prisma.user.create({
    data: {
      email: 'siti@gmail.com',
      password: passwordHash,
      role: Role.WARGA,
      warga: {
        create: {
          nik: '3201000000000006',
          namaLengkap: 'Siti Rahmawati',
          noHp: '081299990000',
          nomorRumah: 'B-14',
          jenisKelamin: 'P',
        },
      },
    },
    include: { warga: true },
  });

  console.log('✅ Akun User (RT, Bendahara, Sekretaris, Satpam, Budi, Siti) berhasil dibuat!');

  // 4. Seed Iuran Warga
  if (wargaBudi.warga && wargaSiti.warga) {
    await prisma.iuran.createMany({
      data: [
        { wargaId: wargaBudi.warga.id, bulan: 7, tahun: 2026, jumlah: 50000, isLunas: true, tanggalBayar: new Date() },
        { wargaId: wargaSiti.warga.id, bulan: 7, tahun: 2026, jumlah: 50000, isLunas: false },
      ],
    });
  }

  // 5. Seed Kas RT
  await prisma.kasRT.createMany({
    data: [
      { jenis: JenisTransaksiKas.PEMASUKAN, kategori: 'Iuran Warga', jumlah: 500000, keterangan: 'Iuran Bulanan warga Juli', rekening: 'BRI' },
      { jenis: JenisTransaksiKas.PEMASUKAN, kategori: 'Sumbangan', jumlah: 150000, keterangan: 'Sumbangan Kas Tunai RT', rekening: 'TUNAI' },
      { jenis: JenisTransaksiKas.PENGELUARAN, kategori: 'Operasional', jumlah: 100000, keterangan: 'Beli Sapu & Alat Kebersihan Pos Ronda', rekening: 'TUNAI' },
    ],
  });

  // 6. Seed Tabungan Warga (Budi & Siti)
  if (wargaBudi.warga && wargaSiti.warga) {
    const tabunganBudi = await prisma.tabunganWarga.create({
      data: { wargaId: wargaBudi.warga.id, saldo: 150000 },
    });
    await prisma.transaksiTabungan.createMany({
      data: [
        { tabunganId: tabunganBudi.id, jenis: JenisTabungan.SETOR, jumlah: 100000, keterangan: 'Setoran Awal' },
        { tabunganId: tabunganBudi.id, jenis: JenisTabungan.SETOR, jumlah: 50000, keterangan: 'Setoran Bulan Juli' },
      ],
    });

    const tabunganSiti = await prisma.tabunganWarga.create({
      data: { wargaId: wargaSiti.warga.id, saldo: 75000 },
    });
    await prisma.transaksiTabungan.create({
      data: { tabunganId: tabunganSiti.id, jenis: JenisTabungan.SETOR, jumlah: 75000, keterangan: 'Setoran Awal' },
    });
  }

  // 7. Seed Arisan RT
  const arisanRT = await prisma.arisanRT.create({
    data: { namaArisan: 'Arisan Bulanan Ibu-Ibu RT', nominalIuran: 50000, periode: 'Bulanan' },
  });

  if (wargaBudi.warga && wargaSiti.warga && bendaharaUser.warga) {
    await prisma.pesertaArisan.createMany({
      data: [
        { arisanId: arisanRT.id, wargaId: wargaBudi.warga.id },
        { arisanId: arisanRT.id, wargaId: wargaSiti.warga.id },
        { arisanId: arisanRT.id, wargaId: bendaharaUser.warga.id, isPemenang: true, tglMenang: new Date() },
      ],
    });
  }

  // 8. Seed Pinjaman Warga
  if (wargaBudi.warga && wargaSiti.warga) {
    const pinjamanBudi = await prisma.pinjaman.create({
      data: {
        wargaId: wargaBudi.warga.id,
        jumlah: 500000,
        tenorBulan: 5,
        sisaPinjaman: 400000,
        status: StatusPengajuanPinjaman.APPROVED,
        keterangan: 'Pinjaman modal usaha kecil',
      },
    });

    await prisma.angsuranPinjaman.create({
      data: { pinjamanId: pinjamanBudi.id, jumlah: 100000 },
    });

    await prisma.pinjaman.create({
      data: {
        wargaId: wargaSiti.warga.id,
        jumlah: 300000,
        tenorBulan: 3,
        sisaPinjaman: 300000,
        status: StatusPengajuanPinjaman.PENDING,
        keterangan: 'Pinjaman biaya mendesak',
      },
    });
  }

  // 9. Seed UMKM Warga
  if (wargaBudi.warga && wargaSiti.warga) {
    await prisma.umkmWarga.createMany({
      data: [
        { wargaId: wargaBudi.warga.id, namaUsaha: 'Kripik Pedas Budi', kategori: 'Kuliner', deskripsi: 'Aneka cemilan kripik pedas gurih', kontakWa: '081277778888' },
        { wargaId: wargaSiti.warga.id, namaUsaha: 'Siti Tailor & Jahit', kategori: 'Jasa', deskripsi: 'Jasa jahit baju wanita dan perbaikan pakaian', kontakWa: '081299990000' },
      ],
    });
  }

  // 10. Seed Bansos Warga
  if (wargaSiti.warga) {
    await prisma.bansosWarga.create({
      data: { wargaId: wargaSiti.warga.id, jenisBansos: 'Sembako Bulanan', tahun: 2026, keterangan: 'Penerima Bantuan Sembako RT' },
    });
  }

  // 11. Seed Inventaris & Peminjaman
  if (wargaBudi.warga) {
    const barang1 = await prisma.inventaris.create({
      data: { namaBarang: 'Tangga Alumunium 3M', kategori: 'Perlengkapan', jumlah: 2, kondisi: 'Baik' },
    });
    const barang2 = await prisma.inventaris.create({
      data: { namaBarang: 'Tikar Pandan Gulung', kategori: 'Perlengkapan', jumlah: 6, kondisi: 'Baik' },
    });

    await prisma.peminjamanBarang.create({
      data: {
        inventarisId: barang2.id,
        wargaId: wargaBudi.warga.id,
        jumlah: 2,
        rencanaKembali: new Date('2026-08-01'),
      },
    });
  }

  // 12. Seed Polling Warga
  const pollingKarpet = await prisma.polling.create({
    data: {
      judul: 'Pembelian Karpet Masjid RT',
      deskripsi: 'Ada wacana pembelian karpet baru, apakah warga setuju?',
      pilihan: {
        create: [{ teks: 'Setuju' }, { teks: 'Tidak Setuju' }, { teks: 'Golput' }],
      },
    },
    include: { pilihan: true },
  });

  if (wargaBudi.warga && pollingKarpet.pilihan[0]) {
    await prisma.pollingVote.create({
      data: {
        pollingId: pollingKarpet.id,
        optionId: pollingKarpet.pilihan[0].id,
        wargaId: wargaBudi.warga.id,
      },
    });
  }

  // 13. Seed Pengumuman, Surat, Laporan, Tamu
  if (wargaBudi.warga && wargaSiti.warga) {
    await prisma.suratPengantar.create({
      data: { wargaId: wargaBudi.warga.id, jenisSurat: 'Pengantar Pembuatan KTP', keperluan: 'Pembuatan KTP Elektronik Baru', status: StatusSurat.PENDING },
    });

    await prisma.laporan.create({
      data: { wargaId: wargaSiti.warga.id, judul: 'Lampu Jalan Blok B Padam', deskripsi: 'Lampu dekat B-14 padam sejak semalam', kategori: 'Infrastruktur', status: StatusLaporan.PENDING },
    });

    await prisma.bukuTamu.create({
      data: { wargaId: wargaBudi.warga.id, namaTamu: 'Rian Kurnia (Kurir JNE)', keperluan: 'Pengiriman Paket', status: StatusTamu.MASUK },
    });
  }

  await prisma.pengumuman.createMany({
    data: [
      { judul: 'Kerja Bakti Masal Menyambut HUT RI', isi: 'Kumpul jam 07.00 WIB di Pos Ronda.', kategori: 'Kegiatan', isPinned: true },
      { judul: 'Jadwal Pembayaran Iuran Kebersihan', isi: 'Iuran dapat dibayarkan ke Ibu Ani (Bendahara) atau via transfer.', kategori: 'Keuangan', isPinned: false },
    ],
  });

  // 14. Seed Kegiatan & Notulen
  await prisma.kegiatanRT.create({
    data: { judul: 'Rapat Persiapan Kerja Bakti', kategori: 'Rapat', tglKegiatan: new Date('2026-08-10'), jamMulai: '19:30', lokasi: 'Balai Warga RT 03' },
  });

  await prisma.notulenRapat.create({
    data: { judul: 'Rapat Evaluasi Keamanan Pos Ronda', moderator: 'Pak Suharto', tempat: 'Balai Warga', isi: 'Evaluasi pos ronda malam dan rencana pengadaan CCTV tambahan.', status: 'FINAL' },
  });

  console.log('🎉 SEEDING SELESAI DENGAN SUKSES LENGKAP 100%!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });