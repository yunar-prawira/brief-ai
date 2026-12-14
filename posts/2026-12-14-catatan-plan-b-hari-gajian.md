---
title: "Catatan — Hari gajian tidak punya hari cadangan"
date: 2026-12-14
tag: "HR"
ringkas: "Payroll di kontrak cuma satu fitur. Di kalender karyawan, dia tanggal yang tidak bisa digeser. Enam pertanyaan, satu urutan 72 jam, dan daftar yang harus masuk kontrak vendor sebelum insiden berikutnya."
---

Beberapa pekan lalu hiruk-pikuknya bukan soal uang, tapi soal sistem yang memegang uang: proses payroll di banyak perusahaan kena imbas satu gangguan. Yang bikin aku berhenti membaca beritanya bukan skalanya, tapi satu kalimat dari seseorang yang tujuh tahun mengimplementasikan HCM — termasuk payroll — dan bilang bahwa sepanjang kariernya, pertanyaan ini hampir tidak pernah muncul saat evaluasi vendor:

> Kalau sistem ini mati dua hari sebelum gajian, kita ngapain?

Pertanyaan itu kelihatan sepele sampai kamu sadar bahwa payroll adalah satu-satunya modul yang punya tanggal mati. SLA aplikasi lain diukur dengan toleransi jam atau hari. Payroll diukur dengan kalender: tanggal 25, tanggal 1, tanggal 10 untuk setoran berikutnya. Tidak ada "besok juga tidak apa-apa", karena yang menunggu bukan dashboard, tapi cicilan, sewa, dan uang sekolah.

## Yang biasanya cuma jadi asumsi

Di banyak implementasi, asumsinya sederhana dan tidak pernah ditulis: itu urusan vendor. Apa pun yang terjadi, mereka yang harus bikin jalan. Asumsi ini bertahan karena selama sistemnya hidup, tidak ada yang perlu dibuktikan.

Masalahnya, insiden tidak menghormati pembagian kerja di kontrak. Ketika sistem mati, yang pertama dihubungi bukan vendor, tapi HR. Yang ditanya bukan "apa penyebabnya", tapi "gajian tetap jalan?". Dan vendor — yang juga tidak menginginkan insiden ini — biasanya baru bisa memberi jawaban dalam hitungan jam, sementara keputusan harus diambil dalam hitungan menit.

Selisih antara "jam" dan "menit" itulah yang sebenarnya perlu direncanakan. Bukan menebak kapan vendor gagal, tapi menyiapkan siapa yang mengambil alih ketika jawaban belum datang.

## Enam pertanyaan yang harus punya jawaban sebelum insiden

Kalau jawabannya belum ada, jangan tunggu rapat berikutnya. Tulis sekarang, satu halaman, dan simpan di tempat yang bisa dibuka tanpa VPN kantor.

1. **Siapa yang boleh menyatakan insiden payroll?** Bukan siapa yang tahu, tapi siapa yang berwenang bilang "ini gangguan, kita masuk jalur cadangan". Kalau harus menunggu persetujuan berlapis, jam pertama habis untuk rapat.
2. **Siapa yang boleh menyetujui pembayaran di luar sistem?** Transfer manual butuh dua tanda tangan. Nama-namanya harus sudah ada sebelum panik, bukan dicari saat panik.
3. **Di mana daftar gaji terakhir yang sudah diverifikasi, dan bisakah diunduh hari ini?** Bukan "ada di sistem", tapi "ada di laptop ini, formatnya bisa dibuka". Register periode terakhir plus daftar selisih periode berjalan — karyawan masuk, keluar, lembur, potongan — cukup untuk membayar 95% dengan benar.
4. **Jam berapa cut-off bank untuk transfer massal hari itu?** Ini angka yang menentukan semuanya. Kalau cut-off jam 14.00 dan keputusan diambil jam 15.30, rencana terbaik pun tidak menolong.
5. **Siapa yang bicara ke karyawan, lewat kanal apa, dan dengan kalimat apa?** Satu kanal, satu suara. Kalau lima orang HR menjawab di lima grup WhatsApp, kekacauan informasinya lebih merusak daripada keterlambatannya.
6. **Apa konsekuensi kepatuhannya?** Setoran PPh 21 dan iuran BPJS punya jatuh tempo bulanan, dan keterlambatan punya konsekuensi administratif. Ini yang membuat payroll bukan sekadar urusan internal.

Enam pertanyaan ini tidak butuh vendor, tidak butuh anggaran, dan bisa dijawab dalam satu jam rapat. Yang membuatnya tidak pernah terjawab biasanya bukan sulit, tapi karena tidak ada yang merasa perlu.

## Urutan 72 jam

Kalau sistem benar-benar tidak bisa diakses mendekati tanggal gajian, urutannya kira-kira begini.

**T-72 jam — putuskan, jangan menunggu.** Kalau gangguan sudah berumur lebih dari satu hari kerja dan vendor belum bisa memberi tanggal pasti, anggap tanggal gajian tetap. Keputusan paling mahal adalah menunda keputusan.

**T-48 jam — kunci angkanya.** Ambil register terakhir, susun daftar selisih periode ini, dan minta satu orang menandatangani angka finalnya. Di jalur cadangan, satu angka yang salah lebih berbahaya daripada satu sistem yang mati: sistem yang mati terlihat, angka yang salah tidak.

**T-24 jam — bayar yang pasti dulu.** Gaji pokok dan tunjangan tetap lebih penting daripada komponen variabel yang masih bisa dihitung ulang. Membayar 90% tepat waktu jauh lebih baik daripada 100% terlambat, asalkan komunikasinya jujur bahwa sisanya menyusul di tanggal yang disebutkan.

**Hari H — kabari sebelum ditanya.** Pesan pertama keluar sebelum jam kerja dimulai, bukan setelah ada yang bertanya. Isinya tiga hal: apa yang terjadi, apa yang sudah dilakukan, kapan kepastian berikutnya. Tanpa nama vendor, tanpa spekulasi penyebab.

Satu catatan kecil yang sering terlewat: slip gaji. Setelah uang masuk, pertanyaan berikutnya adalah "slip saya mana". PDF slip periode sebelumnya yang tersimpan rapi bisa dipakai sebagai rujukan sementara, dengan keterangan jelas bahwa itu bukan dokumen final.

## Yang harus masuk kontrak, bukan cuma dijanjikan di rapat

Ini bagian yang paling jarang dibicarakan saat evaluasi, dan paling mahal saat insiden.

- **RTO khusus payroll**, bukan RTO sistem secara umum. Angkanya harus jam, bukan hari.
- **Hak mengekspor data kapan saja**, termasuk rincian perhitungan, bukan hanya total. Vendor yang hanya memberi laporan ringkasan memaksa kamu membayar ulang untuk mengetahui angkanya.
- **Batas waktu notifikasi insiden.** Kamu berhak tahu sebelum tahu dari grup karyawan.
- **Nama dan nomor orang yang dihubungi jam 2 pagi.** Bukan nomor layanan umum.
- **Hak menguji pemulihan data setahun sekali.** Backup yang tidak pernah diuji bukan backup, tapi asumsi.
- **Bantuan transisi kalau kerja sama berakhir.** Data yang tidak bisa diambil adalah bentuk lain dari downtime.
- **Batas tanggung jawab yang masuk akal** dibandingkan kerusakan nyata. Payroll yang telat bisa memicu kompensasi, denda, dan kepercayaan yang hilang — bukan sekadar satu hari kerja.

## Latihan setahun sekali, cukup satu

Yang membuat rencana cadangan gagal bukan isinya, tapi karena belum pernah dicoba. Sekali setahun, jalankan satu siklus payroll di luar sistem: dari ekspor register sampai file transfer siap kirim. Ukur waktunya. Kalau butuh tiga hari, kamu baru tahu bahwa rencanamu tidak menolong untuk cut-off jam 14.00.

Latihan ini juga menguji hal yang tidak terlihat di dokumen: apakah orang yang tahu caranya masih bekerja di perusahaan yang sama.

## Benang merahnya

Payroll mungkin cuma satu baris fitur di kontrak, satu modul di antara dua puluh. Tapi bagi setiap orang yang menerima transfernya, itu bukan fitur — itu janji, dan janji punya tanggal.

Rencana cadangan tidak dibuat karena kita menduga vendor akan gagal. Dia dibuat karena ketika sesuatu gagal, yang diingat bukan siapa yang salah, tapi siapa yang sudah siap. Dan kesiapan itu selalu diputuskan jauh sebelum hari gajian, di dokumen yang tidak pernah dibaca sampai sistemnya mati.
