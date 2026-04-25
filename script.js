// 1. KONFIGURASI (Hanya sekali deklarasi)
// const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzRreSiKP_SjA61rs_FDg9sDfNfo5lYiryQOxrdmWIRBekEj9wT_UIl2Ej0qQOV3htizg/exec"; 
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzRreSiKP_SjA61rs_FDg9sDfNfo5lYiryQOxrdmWIRBekEj9wT_UIl2Ej0qQOV3htizg/exec";
let timeLeft = 30 * 60;
let timerInterval;

// Data Soal
// const questionsPG = [];
// for (let i = 1; i <= 40; i++) {
//     questionsPG.push({
//         q: `Pertanyaan Pilihan Ganda nomor ${i}?`,
//         a: "A", 
//         options: ["A", "B", "C", "D"]
//     });
// }

const questionsPG = [
    {
        q: "Apa fungsi utama dari tag <html> dalam pengembangan web?",
        a: "Mendefinisikan akar dari dokumen HTML",
        options: ["Membuat teks tebal", "Mendefinisikan akar dari dokumen HTML", "Menyisipkan gambar", "Membuat link"]
    },
    {
        q: "Komponen Arduino yang berfungsi sebagai otak untuk menjalankan program adalah...",
        a: "Mikrokontroler",
        options: ["Resistor", "Kapasitor", "Mikrokontroler", "Breadboard"]
    },
    {
        q: "Bahasa pemrograman yang digunakan untuk memberikan logika pada halaman web adalah...",
        a: "JavaScript",
        options: ["HTML", "CSS", "JavaScript", "PHP"]
    },
    {
        q: "Berapakah hasil dari 5 + 5 dalam operasi logika pemrograman?",
        a: "10",
        options: ["5", "15", "10", "20"]
    },
    // Soal 5 sampai 40 (Silakan ganti teksnya sesuai kebutuhan)
    { q: "Pertanyaan soal nomor 5?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 6?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 7?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 8?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 9?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 10?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 11?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 12?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 13?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 14?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 15?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 16?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 17?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 18?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 19?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 20?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 21?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 22?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 23?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 24?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 25?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 26?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 27?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 28?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 29?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 30?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 31?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 32?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 33?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 34?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 35?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 36?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 37?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 38?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 39?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] },
    { q: "Pertanyaan soal nomor 40?", a: "Jawaban Benar", options: ["Pilihan A", "Jawaban Benar", "Pilihan C", "Pilihan D"] }
];

// Fungsi Pembangkit Soal
function generateQuestions() {
    const pgContainer = document.getElementById('questions-pg');
    const essayContainer = document.getElementById('questions-essay');

    if (!pgContainer || !essayContainer) return;

    pgContainer.innerHTML = "<h3>I. Pilihan Ganda</h3>";
    questionsPG.forEach((item, index) => {
        let html = `
        <div class="question-block" style="margin-bottom: 20px;">
            <p><strong>${index + 1}.</strong> ${item.q}</p>
            ${item.options.map(opt => `
                <label style="display: block; margin-bottom: 5px; cursor: pointer;">
                    <input type="radio" name="pg${index}" value="${opt}" required> ${opt}
                </label>`).join('')}
        </div>`;
        pgContainer.innerHTML += html;
    });

    essayContainer.innerHTML = "<h3>II. Soal Essay</h3>";
    for (let i = 1; i <= 7; i++) {
        essayContainer.innerHTML += `
            <div class="question-block" style="margin-bottom: 20px;">
                <p><strong>${i}.</strong> Jawaban Essay nomor ${i}:</p>
                <textarea name="essay${i}" required style="width: 100%; height: 80px;" placeholder="Ketik di sini..."></textarea>
            </div>`;
    }
}

// Fungsi Mulai
function startExam() {
    console.log("Fungsi startExam dipicu!"); // Cek di console
    const nameInput = document.getElementById('userName');

    if (!nameInput.value.trim()) {
        alert("Masukkan nama terlebih dahulu!");
        return;
    }

    // Sembunyikan Overlay & Tampilkan Ujian
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('exam-container').classList.remove('hidden');
    document.getElementById('user-display').innerText = "Peserta: " + nameInput.value;

    // Panggil generator soal
    generateQuestions();

    // Mulai Timer
    startTimer();

    // Fullscreen (Opsional, beberapa browser memblokir ini)
    try {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        }
    } catch (e) {
        console.log("Fullscreen ditolak");
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        document.getElementById('timer').innerText = `Sisa Waktu: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Waktu habis!");
            finishExam();
        }
        timeLeft--;
    }, 1000);
}

function finishExam() {
    clearInterval(timerInterval);
    const form = document.getElementById('quizForm');
    const formData = new FormData(form);
    let scorePG = 0;

    questionsPG.forEach((item, index) => {
        if (formData.get(`pg${index}`) === item.a) scorePG++;
    });

    const finalScore = (scorePG / questionsPG.length) * 100;

    // Kirim data ke Sheets (opsional)
    if (GOOGLE_SHEET_URL !== "URL_APPS_SCRIPT_ANDA") {
        fetch(GOOGLE_SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify({
                nama: document.getElementById('userName').value,
                skorPG: finalScore,
                jawaban: Object.fromEntries(formData)
            })
        });
    }

    document.getElementById('exam-container').classList.add('hidden');
    document.getElementById('result-container').classList.remove('hidden');
    document.getElementById('score-display').innerHTML = `<h1 style="color: green;">Nilai PG: ${finalScore}</h1>`;

    if (document.fullscreenElement) document.exitFullscreen();
}

// HUBUNGKAN TOMBOL SECARA OTOMATIS SAAT HALAMAN DIBUKA
document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById('btnStart');
    if (btn) {
        btn.addEventListener('click', startExam);
        console.log("Sistem Siap. Tombol 'Mulai Ujian' sudah aktif.");
    } else {
        console.error("EROR: Tombol dengan id='btnStart' tidak ditemukan di HTML!");
    }

    const form = document.getElementById('quizForm');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            if (confirm("Apakah Anda yakin ingin menyelesaikan ujian?")) finishExam();
        };
    }
});