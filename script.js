// Menunggu hingga seluruh halaman HTML selesai dimuat
document.addEventListener('DOMContentLoaded', () => {

    // 1. DAFTAR JAWABAN (NUBuat)
    // Ini adalah inti dari "mainan" ini.
    const prophecies = [
        "Bintang-bintang berkata 'Ya', dengan pasti.",
        "Masa depanmu masih berkabut, coba tanya lagi.",
        "Sebuah peluang besar akan muncul saat kamu tidak menduganya.",
        "Fokus pada tujuanmu, jawaban akan datang sendirinya.",
        "Jawabannya ada di dalam dirimu, bukan di aplikasi ini.",
        "Tanda-tandanya terlihat positif.",
        "Jangan ragu, ambil langkah itu!",
        "Waktunya belum tepat untuk sebuah jawaban.",
        "Seseorang dari masa lalu akan membawa kabar tak terduga.",
        "Keberuntungan sedang berpihak padamu.",
        "Hasilnya akan mengejutkan, bersiaplah.",
        "Itu adalah ide yang berisiko. Pertimbangkan baik-baik.",
        "Langit meragukan pertanyaanmu..."
    ];

    // 2. Mengambil semua elemen interaktif
    const questionPortal = document.getElementById('question-portal');
    const loadingState = document.getElementById('loading-state');
    const resultPortal = document.getElementById('result-portal');

    const questionInput = document.getElementById('questionInput');
    const predictButton = document.getElementById('predictButton');
    const resetButton = document.getElementById('resetButton');

    const userQuestionDisplay = document.getElementById('user-question-display');
    const prophecyAnswerDisplay = document.getElementById('prophecy-answer-display');

    // 3. Fungsi utama untuk mendapatkan "Takdir"
    function getPrediction() {
        const question = questionInput.value.trim();

        // Validasi: Cek apakah pertanyaan diisi
        if (question === "") {
            alert("Kamu harus mengetik sebuah pertanyaan untuk dilihat takdirnya!");
            return;
        }

        // Tampilkan pertanyaan di kartu hasil (meskipun kartunya masih tersembunyi)
        userQuestionDisplay.textContent = question;

        // 1. Sembunyikan portal pertanyaan
        questionPortal.classList.add('hidden');
        
        // 2. Tampilkan portal "loading"
        loadingState.classList.remove('hidden');

        // 3. Simulasi proses "Menerawang Takdir" (Delay)
        // Dibuat 2.5 detik agar terasa "magis"
        setTimeout(() => {
            // Pilih jawaban acak dari array
            const randomIndex = Math.floor(Math.random() * prophecies.length);
            const prophecy = prophecies[randomIndex];

            // Tampilkan jawaban
            prophecyAnswerDisplay.textContent = prophecy;

            // Sembunyikan "loading"
            loadingState.classList.add('hidden');
            
            // Tampilkan portal "hasil"
            resultPortal.classList.remove('hidden');

        }, 2500); // 2500 milidetik = 2.5 detik
    }

    // 4. Fungsi untuk mereset aplikasi (Tanya Lagi)
    function resetApp() {
        // Sembunyikan portal hasil
        resultPortal.classList.add('hidden');
        
        // Kosongkan input
        questionInput.value = "";
        
        // Tampilkan kembali portal pertanyaan awal
        questionPortal.classList.remove('hidden');
    }

    // 5. Menambahkan Event Listener
    
    // Saat tombol 'Lihat Takdirmu' diklik
    predictButton.addEventListener('click', getPrediction);

    // Saat menekan 'Enter' di keyboard
    questionInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            getPrediction();
        }
    });

    // Saat tombol 'Tanya Lagi' diklik
    resetButton.addEventListener('click', resetApp);
});