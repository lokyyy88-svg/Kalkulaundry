/**
 * Membuat Google Form "Uji Coba Aplikasi KalkuLaundry" secara otomatis.
 * Cara pakai: script.google.com > Project baru > tempel kode ini > Run "buatForm".
 */
function buatForm() {
  var form = FormApp.create('Uji Coba Aplikasi KalkuLaundry');
  form.setDescription(
    'Terima kasih sudah bersedia mencoba aplikasi KalkuLaundry. ' +
    'Jawaban hanya dipakai untuk keperluan tugas Ujian Akhir Semester Pemrograman Dasar.'
  );

  // ===== Halaman 1: Data responden =====
  form.addTextItem()
    .setTitle('Nama Lengkap')
    .setRequired(true);

  var status = form.addMultipleChoiceItem();
  status.setTitle('Status')
    .setChoices([status.createChoice('Mahasiswa UIN')])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Seberapa sering Anda memakai jasa laundry')
    .setChoiceValues([
      'Hampir setiap minggu',
      'Sebulan 1 sampai 3 kali',
      'Jarang',
      'Belum pernah'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Perangkat yang Anda pakai untuk mencoba aplikasi')
    .setChoiceValues(['HP', 'Laptop', 'Tablet'])
    .setRequired(true);

  // ===== Halaman 2: Data uji =====
  form.addPageBreakItem()
    .setTitle('Data yang Anda coba')
    .setHelpText('Coba aplikasi dengan data bebas, lalu catat apa yang Anda masukkan dan hasilnya.');

  form.addParagraphTextItem()
    .setTitle('Data yang Anda masukkan (berat, jenis layanan, jumlah kunjungan, antar-jemput)')
    .setHelpText('Contoh: 4,5 kg, Ekspres, 7 kunjungan, antar-jemput Ya')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Total bayar yang tampil di nota (Rp)')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Apakah total tersebut sama dengan hitungan manual Anda?')
    .setChoiceValues(['Ya, sama', 'Tidak sama', 'Tidak sempat menghitung'])
    .setRequired(true);

  // ===== Halaman 3: Penilaian =====
  form.addPageBreakItem()
    .setTitle('Penilaian aplikasi')
    .setHelpText('Skala 1 sampai 5: 1 = sangat tidak setuju, 5 = sangat setuju.');

  var pernyataan = [
    'Aplikasi mudah digunakan',
    'Isian form mudah dipahami',
    'Nota yang tampil jelas dan lengkap',
    'Aplikasi memberi hasil dengan cepat',
    'Pesan kesalahan (misalnya berat 0) mudah dimengerti',
    'Saya akan memakai aplikasi seperti ini untuk usaha laundry'
  ];
  pernyataan.forEach(function (teks) {
    form.addScaleItem()
      .setTitle(teks)
      .setBounds(1, 5)
      .setLabels('Sangat tidak setuju', 'Sangat setuju')
      .setRequired(true);
  });

  form.addParagraphTextItem()
    .setTitle('Kesulitan yang Anda temui saat memakai aplikasi')
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Saran untuk perbaikan aplikasi')
    .setRequired(false);

  Logger.log('Link untuk responden: ' + form.getPublishedUrl());
  Logger.log('Link untuk mengedit  : ' + form.getEditUrl());
}
