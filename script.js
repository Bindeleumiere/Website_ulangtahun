document.addEventListener('DOMContentLoaded', () => {
        
    // 1. TERAPKAN TEMA WARNA
    document.documentElement.style.setProperty('--primary', birthdayData.theme.primaryColor);
    document.documentElement.style.setProperty('--bg', birthdayData.theme.backgroundColor);
    document.documentElement.style.setProperty('--glass-bg', birthdayData.theme.glassColor);
    document.documentElement.style.setProperty('--glass-border', birthdayData.theme.glassBorder);

    // 2. EFEK PERCIKAN EMAS TERUS-MENERUS
    const sparkleCanvas = document.getElementById('ambient-sparkles');
    if (sparkleCanvas) {
        const ctx = sparkleCanvas.getContext('2d');
        let particles = [];

        function resizeCanvas() {
            sparkleCanvas.width = window.innerWidth;
            sparkleCanvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class GoldSparkle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * sparkleCanvas.width;
                this.y = Math.random() * sparkleCanvas.height;
                this.size = Math.random() * 2.5 + 0.5;
                this.speedY = -(Math.random() * 0.4 + 0.1);
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.8 + 0.2;
                this.fadeSpeed = Math.random() * 0.008 + 0.003;
            }
            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                this.opacity -= this.fadeSpeed;
                if (this.opacity <= 0 || this.y < 0) {
                    this.reset();
                    this.y = sparkleCanvas.height + 10;
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(226, 194, 170, ${this.opacity})`;
                ctx.shadowBlur = 6;
                ctx.shadowColor = '#E2C2AA';
                ctx.fill();
            }
        }

        for (let i = 0; i < 75; i++) {
            particles.push(new GoldSparkle());
        }

        function animateSparkles() {
            ctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animateSparkles);
        }
        animateSparkles();
    }

    // 3. ISI KONTEN TEKS
    document.getElementById('teks-pembuka').innerText = birthdayData.pesanPembuka;
    document.getElementById('teks-siap').innerText = birthdayData.pesanSiap;
    document.getElementById('btn-pencet').innerText = birthdayData.teksTombolSiap;
    document.getElementById('foto-utama').src = birthdayData.fotoUtama;
    document.getElementById('nama-hero').innerText = birthdayData.nama;
    document.getElementById('umur-hero').innerText = `Turning ${birthdayData.umur}`;
    document.getElementById('tanggal-ultah').innerText = birthdayData.tanggal;
    document.getElementById('pesan-ultah').innerText = birthdayData.pesanUlangTahun;
    document.getElementById('pesan-setelah-lilin').innerText = birthdayData.pesanSetelahLilin;
    document.getElementById('nama-final').innerText = birthdayData.nama;
    document.getElementById('pesan-terakhir').innerText = birthdayData.pesanTerakhir;
    document.getElementById('nama-pengirim').innerText = birthdayData.namaPengirim;
    
    const bgMusic = document.getElementById('bg-music');
    bgMusic.src = birthdayData.musik;

// 4. RENDER GALERI
const galleryGrid = document.getElementById('gallery-grid');
if (galleryGrid && birthdayData.gallery) {
    galleryGrid.innerHTML = ''; 
    birthdayData.gallery.forEach((item, index) => {
        try {
            const div = document.createElement('div');
            div.className = 'gallery-item';

            // Cek apakah item berupa video
            if (item.type === 'video' || (item.image && item.image.endsWith('.mp4'))) {
                const video = document.createElement('video');
                video.src = item.image;
                video.controls = true;
                video.autoplay = true;
                video.loop = true;
                video.muted = true; // Wajib agar auto-play tidak diblokir browser
                video.playsInline = true;
                video.style.width = '100%';
                video.style.borderRadius = '10px';
                div.appendChild(video);
            } else {
                const img = document.createElement('img');
                img.src = item.image;
                img.alt = item.caption || 'Foto Galeri';
                div.appendChild(img);
            }

            if (item.caption) {
                const caption = document.createElement('p');
                caption.className = 'caption body-text';
                caption.textContent = item.caption;
                div.appendChild(caption);
            }

            galleryGrid.appendChild(div);
        } catch (error) {
            console.error(`Kesalahan Render Item Galeri ${index + 1}:`, error);
        }
    });
    console.log("Render Galeri Selesai.");
} else {
    console.warn("Galeri tidak berisi data.");
}

// 5. RENDER TIMELINE
const timelineContainer = document.getElementById('timeline-container');
birthdayData.timeline.forEach(item => {
    const div = document.createElement('div');
    div.className = 'timeline-item';
    div.innerHTML = `<div class="timeline-year">${item.tahun}</div><p class="body-text">${item.cerita}</p>`;
    timelineContainer.appendChild(div);
});

    // =========================================================
    // 6 & 10. RENDER WISHES & LOGIKA BINTANG
    // =========================================================
    const wishesContainer = document.getElementById('wishes-container');
    const wishCards = []; 

    if (wishesContainer) {
        birthdayData.wishes.forEach((wish) => {
            const div = document.createElement('div');
            div.className = 'wish-card luxury-glass';
            div.innerHTML = `<p class="body-text italic">"${wish}"</p>`;
            
            div.style.display = 'none';
            div.style.opacity = '0';
            div.style.transform = 'translateY(20px)';
            div.style.transition = 'all 0.6s ease-out';
            
            wishesContainer.appendChild(div);
            wishCards.push(div);
        });
    }

    const voucherModal = document.getElementById('voucher-modal');
    const closeVoucherModal = document.getElementById('close-voucher-modal');
    let foundStarsCount = 0;

    // FUNGSI INISIALISASI BINTANG (Dipanggil saat PIN Benar)
    function initHiddenStars() {
        const hiddenStars = document.querySelectorAll('.hidden-star');
        
        hiddenStars.forEach((star, index) => {
            star.addEventListener('click', function(e) {
                e.stopPropagation(); // Cegah event meletup ke parent element
                
                if (this.style.opacity !== '0') {
                    foundStarsCount++;
                    
                    // 1. Efek Hilang
                    this.style.transform = 'scale(0)';
                    this.style.opacity = '0';
                    this.style.pointerEvents = 'none'; 
                    
                    // 2. Efek Confetti Kecil
                    if (typeof confetti === 'function') {
                        const rect = this.getBoundingClientRect();
                        confetti({
                            particleCount: 35,
                            spread: 50,
                            origin: {
                                x: (rect.left + rect.width / 2) / window.innerWidth,
                                y: (rect.top + rect.height / 2) / window.innerHeight
                            },
                            colors: ['#FFD700', '#E2C2AA'],
                            zIndex: 99999
                        });
                    }

                    // 3. Munculkan Harapan & Auto Scroll
                    if (wishCards[index]) {
                        wishCards[index].style.display = 'block'; 
                        
                        setTimeout(() => {
                            wishCards[index].style.opacity = '1';
                            wishCards[index].style.transform = 'translateY(0)';
                            wishCards[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }, 50);
                    }

                    // 4. Cek Jika 5 Bintang Terkumpul
                    if (foundStarsCount === 5 && voucherModal) {
                        setTimeout(() => {
                            voucherModal.style.display = 'flex';
                            setTimeout(() => { voucherModal.style.opacity = '1'; }, 10);
                            
                            if (typeof confetti === 'function') {
                                confetti({
                                    particleCount: 250, spread: 120, origin: { y: 0.5 },
                                    colors: ['#FFD700', '#E2C2AA', '#FFFFFF'], zIndex: 99999
                                });
                            }
                        }, 1200);
                    }
                }
            });
        });
    }

    if (closeVoucherModal) {
        closeVoucherModal.addEventListener('click', () => {
            voucherModal.style.opacity = '0';
            setTimeout(() => { voucherModal.style.display = 'none'; }, 300);
        });
    }

    // 7. CINEMATIC OPENING LOGIC
    const btnBuka = document.getElementById('btn-buka');
    const btnPencet = document.getElementById('btn-pencet');
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const openingScreen = document.getElementById('opening-screen');
    const mainContent = document.getElementById('main-content');
    const btnMusic = document.getElementById('btn-music');
    let isPlaying = false;

    btnBuka.addEventListener('click', () => {
        step1.style.opacity = '0';
        setTimeout(() => {
            step1.style.display = 'none';
            step2.style.display = 'block';
            void step2.offsetWidth; 
            step2.style.opacity = '1';
            step2.style.transform = 'scale(1)';
        }, 800);
    });

    btnPencet.addEventListener('click', () => {
        openingScreen.style.opacity = '0';
        openingScreen.style.transform = 'scale(1.05)';
        setTimeout(() => {
            openingScreen.style.display = 'none';
            mainContent.style.display = 'block';
            bgMusic.play().then(() => { isPlaying = true; }).catch(() => {});
            setTimeout(() => {
                mainContent.style.opacity = '1';
                window.scrollTo(0, 0);
            }, 100);
        }, 1200);
    });

    // SCROLL DOWN
    document.getElementById('scroll-indicator').addEventListener('click', () => {
        window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    });

    // MUSIC CONTROL
    btnMusic.addEventListener('click', () => {
        if(isPlaying) { bgMusic.pause(); btnMusic.innerHTML = '<i class="ph ph-play"></i>'; }
        else { bgMusic.play(); btnMusic.innerHTML = '<i class="ph ph-pause"></i>'; }
        isPlaying = !isPlaying;
    });

    // BLUR REVEAL ON SCROLL
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.scroll-blur').forEach(el => observer.observe(el));

    // LIGHTBOX
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    window.openLightbox = (src, caption) => {
        lightboxImg.src = src; lightboxCaption.innerText = caption;
        lightbox.style.display = 'flex';
        setTimeout(() => { lightbox.style.opacity = '1'; }, 10);
    };
    document.querySelector('.close-lightbox').addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    // 8. EFEK TAMBAHAN KEMBANG API SETELAH TIUP LILIN
    const flame = document.getElementById('flame');
    const afterWish = document.getElementById('after-wish');
    const candle = document.getElementById('candle');
    let isBlown = false;

    function randomInRange(min, max) { return Math.random() * (max - min) + min; }

    const blowOutCandle = () => {
        if(isBlown) return;
        isBlown = true;
        flame.style.opacity = '0'; 
        flame.style.transform = 'scale(0)';
        
        confetti({
            particleCount: 160,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#E2C2AA', '#FFFFFF', '#FFD700', '#D4AF37'],
            zIndex: 9999
        });

        const fireworksDuration = 4 * 1000;
        const animationEnd = Date.now() + fireworksDuration;

        const fireworksInterval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(fireworksInterval);

            const particleCount = 40 * (timeLeft / fireworksDuration);
            confetti({
                startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999, particleCount,
                origin: { x: randomInRange(0.15, 0.35), y: Math.random() - 0.2 },
                colors: ['#E2C2AA', '#FFD700', '#FFFFFF']
            });
            confetti({
                startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999, particleCount,
                origin: { x: randomInRange(0.65, 0.85), y: Math.random() - 0.2 },
                colors: ['#E2C2AA', '#D4AF37', '#FFFFFF']
            });
        }, 300);

        var endRain = Date.now() + fireworksDuration;
        (function frame() {
            confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#E2C2AA', '#FFD700'], zIndex: 9999, shapes: ['star'] });
            confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#E2C2AA', '#FFFFFF'], zIndex: 9999, shapes: ['star'] });
            if (Date.now() < endRain) requestAnimationFrame(frame);
        }());

        setTimeout(() => { 
            afterWish.style.display = 'block'; 
            void afterWish.offsetWidth;
            afterWish.classList.add('blur-reveal');
        }, 1000);
    };

    if (candle) { candle.addEventListener('click', blowOutCandle); }

    // MICROPHONE DETECTOR
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function(stream) {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const analyser = audioContext.createAnalyser();
            const microphone = audioContext.createMediaStreamSource(stream);
            const scriptProcessor = audioContext.createScriptProcessor(2048, 1, 1);
            analyser.smoothingTimeConstant = 0.8; analyser.fftSize = 1024;
            
            microphone.connect(analyser); 
            analyser.connect(scriptProcessor); 
            scriptProcessor.connect(audioContext.destination);

            scriptProcessor.onaudioprocess = function() {
                const array = new Uint8Array(analyser.frequencyBinCount); 
                analyser.getByteFrequencyData(array);
                let values = 0; 
                for (let i = 0; i < array.length; i++) { values += (array[i]); }
                if ((values / array.length) > 60 && !isBlown) blowOutCandle();
            };
        }).catch(() => console.log("Akses mic dilewati/ditolak."));
    }
    
    // 9. LOGIKA PUZZLE RAHASIA (SECRET VAULT)
    const pinHintElement = document.getElementById('pin-hint');
    if(pinHintElement) pinHintElement.innerText = birthdayData.rahasia.hint;
    
    const correctPin = birthdayData.rahasia.pin;
    let currentPin = "";
    
    const keys = document.querySelectorAll('.key');
    const digits = document.querySelectorAll('.digit');
    const pinDisplay = document.getElementById('pin-display');
    const vaultSection = document.getElementById('vault-section');
    const lockedContent = document.getElementById('locked-content');

    function updateDigits() {
        digits.forEach((digit, index) => {
            if (index < currentPin.length) {
                digit.innerText = currentPin[index]; 
                digit.classList.add('filled');
            } else {
                digit.innerText = ""; 
                digit.classList.remove('filled');
            }
        });
    }

    keys.forEach(key => {
        key.addEventListener('click', () => {
            if (key.classList.contains('empty-key')) return;

            if (key.classList.contains('clear-key') || key.innerHTML.includes('backspace')) {
                currentPin = currentPin.slice(0, -1);
                updateDigits();
                return;
            }

            if (currentPin.length < 6 && key.innerText.trim() !== "") {
                currentPin += key.innerText.trim();
                updateDigits();

                if (currentPin.length === 6) {
                    setTimeout(() => {
                        if (currentPin === correctPin) {
                            vaultSection.style.opacity = '0';
                            setTimeout(() => {
                                vaultSection.style.display = 'none';
                                lockedContent.style.display = 'block'; 
                                
                                // JALANKAN INISIALISASI BINTANG DAN SCRATCH CARD SETELAH VAULT TERBUKA
                                initScratchCard(); 
                                initHiddenStars();

                                setTimeout(() => {
                                    lockedContent.style.opacity = '1';
                                    confetti({ particleCount: 150, spread: 90, origin: { y: 0.4 }, colors: ['#E2C2AA', '#FFFFFF'], zIndex: 9999 });
                                }, 50);
                            }, 800);
                        } else {
                            pinDisplay.classList.add('error');
                            vaultSection.classList.add('shake');
                            setTimeout(() => {
                                vaultSection.classList.remove('shake');
                                pinDisplay.classList.remove('error');
                                currentPin = ""; 
                                updateDigits();
                            }, 500);
                        }
                    }, 300);
                }
            }
        });
    });

}); 


// =========================================================
// FUNGSI SCRATCH CARD KHUSUS UNTUK MOMENTS (FOTO)
// =========================================================
function initScratchCard() {
    const canvas = document.getElementById("scratch-pad");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const scratchContainer = document.querySelector(".scratch-container");
    
    canvas.width = scratchContainer.offsetWidth;
    canvas.height = scratchContainer.offsetHeight;

    ctx.fillStyle = "#1a1a1a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.font = "14px Montserrat";
    ctx.fillStyle = "rgba(226, 194, 170, 0.4)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨ Gosok di sini ✨", canvas.width / 2, canvas.height / 2);

    ctx.globalCompositeOperation = "destination-out"; 
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.lineWidth = 80; 

    let isDrawing = false;
    let isRevealed = false; 

    function getCoordinates(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function startDrawing(e) {
        if (isRevealed) return;
        isDrawing = true;
        const { x, y } = getCoordinates(e);
        ctx.beginPath();
        ctx.moveTo(x, y);
    }

    function draw(e) {
        if (!isDrawing || isRevealed) return;
        e.preventDefault(); 
        const { x, y } = getCoordinates(e);
        ctx.lineTo(x, y);
        ctx.stroke();
        checkScratchProgress(); 
    }

    function stopDrawing() {
        isDrawing = false;
    }

    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseleave", stopDrawing);

    canvas.addEventListener("touchstart", startDrawing, { passive: false });
    canvas.addEventListener("touchmove", draw, { passive: false });
    canvas.addEventListener("touchend", stopDrawing);

    function checkScratchProgress() {
        if (isRevealed) return; 
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        let transparentPixels = 0;

        for (let i = 0; i < pixels.length; i += 4) {
            if (pixels[i + 3] < 128) {
                transparentPixels++;
            }
        }

        const percentage = (transparentPixels / (pixels.length / 4)) * 100;

        if (percentage > 50) {
            isRevealed = true; 
            canvas.style.opacity = "0"; 
            
            setTimeout(() => {
                const scratchWrapper = document.getElementById("scratch-wrapper-moments");
                if (scratchWrapper) scratchWrapper.style.opacity = "0"; 
                
                setTimeout(() => {
                    if (scratchWrapper) scratchWrapper.style.display = "none";
                    const galleryWrapper = document.getElementById("gallery-wrapper");
                    if (galleryWrapper) {
                        galleryWrapper.style.display = "block";
                        setTimeout(() => {
                            galleryWrapper.style.opacity = "1";
                            confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 }, colors: ['#E2C2AA'], zIndex: 9999 });
                        }, 50);
                    }

                }, 500); 
            }, 500); 
        }
    }
}