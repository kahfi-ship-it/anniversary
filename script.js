// ====== CONFIGURATION: ISI TANGGAL JADIAN KAMU DI SINI ======
// Format: "Bulan Tanggal, Tahun Jam:Menit:Detik"
const tanggalJadian = new Date("October 12, 2024 00:00:00").getTime();
// ============================================================

function updateCountdown() {
    const sekarang = new Date().getTime();
    const selisih = sekarang - tanggalJadian; // Menghitung maju dari tanggal jadian

    // Hitung konversi waktu
    const hari = Math.floor(selisih / (1000 * 60 * 60 * 24));
    const jam = Math.floor((selisih % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const menit = Math.floor((selisih % (1000 * 60 * 60)) / (1000 * 60));
    const detik = Math.floor((selisih % (1000 * 60)) / 1000);

    // Tampilkan ke HTML
    document.getElementById("days").innerText = hari < 10 ? "0" + hari : hari;
    document.getElementById("hours").innerText = jam < 10 ? "0" + jam : jam;
    document.getElementById("minutes").innerText = menit < 10 ? "0" + menit : menit;
    document.getElementById("seconds").innerText = detik < 10 ? "0" + detik : detik;
}

// Update hitungan setiap 1 detik
setInterval(updateCountdown, 1000);

// Fungsi Play/Pause Musik
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

function toggleMusic() {
    if (music.paused) {
        music.play();
        musicBtn.innerText = "⏸️ Jeda Musik";
    } else {
        music.pause();
        musicBtn.innerText = "🎵 Putar Musik";
    }
}