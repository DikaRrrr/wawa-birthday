// === 1. EFEK KETIK KATA-KATA MANIS ===
const pesanTeks = "Selamat ulang tahun yhhh cantikkk, Makasihhh sudah selalu bikin hari-hariku jadi lebih berwarna. Semoga di umur yang baru ini kamu makin bahagia, dan semua yang kamu harapkan bisa terwujud yhh. Maafin aku suka ngeselin terus yh. ini tahun pertama akuu ngerayain ulang tahun pacar akuu yang imoett dan menggemaskan maaf yhh kalau alay😘. Semoga kita terus bareng bareng yhh sampe ulang tahun km yang ke 100 Amiiin. I love you! 🤍";
const typewriterElement = document.getElementById('typewriter-text');
let index = 0;
let sudahDiketik = false;

function ketikTeks() {
    if (index < pesanTeks.length) {
        typewriterElement.innerHTML += pesanTeks.charAt(index);
        index++;
        setTimeout(ketikTeks, 50); // Kecepatan mengetik
    }
}

// Mulai ngetik saat user scroll (berjaga-jaga jika pesannya ada di bawah)
window.addEventListener('scroll', () => {
    const pesanElemen = document.getElementById('pesan');
    if (pesanElemen) {
        const pesanPosisi = pesanElemen.getBoundingClientRect().top;
        if (pesanPosisi < window.innerHeight - 100 && !sudahDiketik) {
            ketikTeks();
            sudahDiketik = true;
        }
    }
});

// === 2. EFEK HUJAN EMOJI ===
function buatEmojiJatuh() {
    const emoji = document.createElement("div");
    emoji.classList.add("heart-bg");
    
    const icons = ['💖', '💕', '✨', '🌸', '🎂', '🥰', '🦋', '💌'];
    emoji.innerText = icons[Math.floor(Math.random() * icons.length)];
    
    emoji.style.left = Math.random() * 100 + "vw";
    const durasi = Math.random() * 4 + 3;
    emoji.style.animationDuration = durasi + "s";
    emoji.style.fontSize = Math.random() * 2 + 1 + "rem";

    document.body.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, durasi * 1000);
}

// === 3. LOGIKA LAYAR INTRO & KEJUTAN ===
        const pesanIntro = [
            "Alooo Wawaaaa 🥰😘",
            "Maaf yhh kalau alay😘😘😘😘😘",
            "bae welahh kan aku alay cuma sama wawaa kesayangan akyuu",
            "Pake laptop ihh bukanyaa🥺",
            "Jangan jutek wae atuu sayangg",
            "km harus suka yh aku bikinin ini",
            "Pasti km excited yhh kayak akuu",
            "Selain udah cantik udah mandi belom",
            "Karena hari ini hari spesial kamu...",
            "Aku punya kejutan kecil buat kamu.",
            "Tapi sebelum masuk,aku harus tes dulu nih! 😜",
            "Coba masukin tanggal jadian kita, inget gk? 👇"
        ];

        let stepSekarang = 0;
        const teksElement = document.getElementById('intro-text');
        const overlay = document.getElementById('intro-overlay');
        const btnLanjut = document.getElementById('btn-lanjut');
        const formTanggal = document.getElementById('form-tanggal');
        const pesanError = document.getElementById('pesan-error');

        // ==== GANTI TANGGAL DI BAWAH INI ====
        // Formatnya HARUS: "Tahun-Bulan-Tanggal" (YYYY-MM-DD)
        // Contoh jika jadian tanggal 14 Februari 2023: "2023-02-14"
        const tanggalJadianBenar = "2025-11-27"; 
        // ====================================

        function nextStep() {
            stepSekarang++;
            
            if (stepSekarang < pesanIntro.length) {
                teksElement.innerText = pesanIntro[stepSekarang];
                
                // Jika sudah sampai di pesan terakhir
                if (stepSekarang === pesanIntro.length - 1) {
                    btnLanjut.style.display = 'none'; // Sembunyikan tombol lanjut
                    formTanggal.style.display = 'block'; // Tampilkan input tanggal
                }
            }
        }

        function cekTanggal() {
            const inputUser = document.getElementById('input-tanggal').value;

            if (inputUser === tanggalJadianBenar) {
                // TANGGAL BENAR! 
                
                // 1. Hilangkan overlay intro
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.style.display = 'none';
                }, 1000);
                
                // 2. LEDAKAN CONFETTI! 
                confetti({
                    particleCount: 150, 
                    spread: 80,         
                    origin: { y: 0.6 }, 
                    colors: ['#5c4132', '#dcbfa6', '#ece0d1', '#ffffff'] // Warna cafe cokelat krem
                });

                // 3. Mulai hujan emoji setelah intro selesai
                setInterval(buatEmojiJatuh, 150);
                
                // 4. Mulai ketik teks 
                setTimeout(() => {
                    if (!sudahDiketik) {
                        ketikTeks();
                        sudahDiketik = true;
                    }
                }, 1000); 

            } else {
                // TANGGAL SALAH! Munculkan pesan error lucu
                pesanError.style.opacity = '1';
                
                // Goyangkan kotak intro sedikit untuk efek salah password
                document.querySelector('.intro-card').style.transform = 'translateX(-10px)';
                setTimeout(() => document.querySelector('.intro-card').style.transform = 'translateX(10px)', 100);
                setTimeout(() => document.querySelector('.intro-card').style.transform = 'translateX(0)', 200);

                // Hilangkan pesan error setelah 3 detik
                setTimeout(() => {
                    pesanError.style.opacity = '0';
                }, 3000);
            }
        }

        // === 4. LOGIKA FOTO KONYOL ACAK ===
const daftarFotoKonyol = [
    "img/pramugari.jpg", 
    "img/bulat.jpg", 
    "img/dimarahin.jpg",
    "img/hihhhh.jpg", 
    "img/idung.jpg", 
    "img/nangis-1.jpg", 
    "img/manyun.jpg", 
    "img/kecil.jpg", 
];

function acakFoto() {
    const imgElement = document.getElementById('silly-img');
    
    // Mengambil foto acak yang berbeda dari yang sedang tampil
    let fotoBaru;
    do {
        fotoBaru = daftarFotoKonyol[Math.floor(Math.random() * daftarFotoKonyol.length)];
    } while (fotoBaru === imgElement.getAttribute('src'));

    // Efek transisi mengecil lalu membesar
    imgElement.style.transform = "scale(0.8) rotate(-5deg)";
    
    setTimeout(() => {
        imgElement.src = fotoBaru;
        imgElement.style.transform = "scale(1) rotate(0deg)";
    }, 200);

    // Tambahan: Ledakan confetti kecil setiap kali klik foto konyol
    confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#5c4132', '#dcbfa6']
    });
}

// === 5. LOGIKA TOMBOL MAAF (JAHIL) ===

// Fungsi agar tombol "Gamau" kabur saat disentuh kursor
function kabur() {
    const btnGamau = document.getElementById('btn-gamau');
    
    // Menghasilkan posisi acak ke kiri/kanan dan atas/bawah
    // Bergerak secara acak antara -100px hingga 100px dari posisi aslinya
    const posisiX = Math.floor(Math.random() * 200) - 100; 
    const posisiY = Math.floor(Math.random() * 100) - 50;  

    btnGamau.style.transform = `translate(${posisiX}px, ${posisiY}px)`;
}

// Fungsi jika dia akhirnya mengklik tombol "Dimaafin"
function dimaafin() {
    // Hilangkan tombol Gamau
    document.getElementById('btn-gamau').style.display = 'none';
    
    // Tampilkan pesan bahagia
    document.getElementById('pesan-dimaafin').style.display = 'block';
    
    // Tembakkan confetti warna cafe lagi sebagai perayaan!
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#5c4132', '#dcbfa6', '#ece0d1']
    });
}

// === 6. LOGIKA PERTANYAAN MAUT (TOMBOL RAKSASA) ===

let ukuranSayang = 1; // Ukuran awal tombol Sayang

function maksaGak() {
    const btnGak = document.getElementById('btn-gak');
    const btnSayang = document.getElementById('btn-sayang');
    
    // Ini yang bikin dia bisa kabur lepas dari barisan saat disentuh
    btnGak.style.position = 'absolute';
    
    const posisiX = Math.floor(Math.random() * 300) - 150; 
    const posisiY = Math.floor(Math.random() * 200) - 100;  
    
    btnGak.style.transform = `translate(${posisiX}px, ${posisiY}px)`;

    ukuranSayang += 0.4; 
    btnSayang.style.transform = `scale(${ukuranSayang})`;
    
    if (ukuranSayang > 2) {
        btnSayang.innerText = "UDAH KLIK INI AJA! ❤️";
    }
}

function jawabSayang() {
    // Hilangkan tombol Gak
    document.getElementById('btn-gak').style.display = 'none';
    
    // Kembalikan ukuran tombol sayang ke normal dan ganti warnanya
    const btnSayang = document.getElementById('btn-sayang');
    btnSayang.style.transform = 'scale(1)';
    btnSayang.innerText = "Hehehe Good Choice! 😘";
    btnSayang.style.pointerEvents = 'none'; // Biar gak bisa diklik lagi
    
    // Tampilkan pesan super alay
    document.getElementById('pesan-cinta').style.display = 'block';
    
    // Ledakan Confetti warna merah cinta yang masif!
    confetti({
        particleCount: 300, // Confettinya lebih banyak
        spread: 120,
        origin: { y: 0.5 },
        colors: ['#ff4d6d', '#d1495b', '#ffb3c6', '#ffffff']
    });
}

// === 7. LOGIKA KUIS TEBAK TEMPAT ===

function jawabSalah(elemenTombol, teksAwal) {
    // Ubah tampilan tombol jadi dicoret
    elemenTombol.classList.add('salah-klik');
    elemenTombol.innerText = "❌ " + teksAwal + " (Bukan dong!)";
    elemenTombol.disabled = true; // Gak bisa diklik lagi

    // Tampilkan pesan ejekan lucu
    const pesan = document.getElementById('pesan-tebak');
    pesan.style.display = 'block';
    pesan.innerText = "Haha bukan yang itu sayang! Coba tebak lagi 😝";
}

function jawabBenar(elemenTombol) {
    // Ubah tampilan tombol jadi highlight
    elemenTombol.classList.add('benar-klik');
    elemenTombol.innerText = "✔️ YEP! 100 Buat Pacarku!";
    
    // Tampilkan pesan benar
    const pesan = document.getElementById('pesan-tebak');
    pesan.style.display = 'block';
    pesan.innerText = "Pintar banget! Siap-siap ya, kita bakal meluncur ke... 👇";
    
    // Otomatis scroll perlahan ke bagian undangan setelah 1.5 detik
    setTimeout(() => {
        document.getElementById('jadwal').scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}