  // Initialize Lucide Icons
    lucide.createIcons();

    // ------------------------------------------
    // DATA MOTOR (MINIMAL 10 UNITS)
    // ------------------------------------------
    const motorData = [
      {
        id: 1,
        name: "Yamaha NMAX 155",
        category: "NMAX",
        isPopular: true,
        hourlyPrice: "Rp15.000",
        dailyPrice: "Rp100.000",
        transmission: "Matic",
        engine: "155 cc",
        passenger: "2 Orang",
        bootCapacity: "24 Liter",
        year: "2024",
        available: true,
        img: "https://i.pinimg.com/1200x/be/0c/3e/be0c3e927b66a4e06080bd3c30ea29c0.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan", "Sanitasi Bersih", "Charger HP Slot"]
      },
      {
        id: 2,
        name: "Honda Vario 160",
        category: "Vario",
        isPopular: true,
        hourlyPrice: "Rp12.000",
        dailyPrice: "Rp85.000",
        transmission: "Matic",
        engine: "160 cc",
        passenger: "2 Orang",
        bootCapacity: "18 Liter",
        year: "2023",
        available: true,
        img: "https://i.pinimg.com/736x/6c/ca/21/6cca211419a957d08f0d65a15f30cc71.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan", "Sanitasi Bersih"]
      },
      {
        id: 3,
        name: "Honda Scoopy 110",
        category: "Scoopy",
        isPopular: true,
        hourlyPrice: "Rp10.000",
        dailyPrice: "Rp75.000",
        transmission: "Matic",
        engine: "110 cc",
        passenger: "2 Orang",
        bootCapacity: "15.4 Liter",
        year: "2024",
        available: true,
        img: "https://i.pinimg.com/736x/1d/af/13/1daf1360ed226983c169bbb541fc3d31.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan", "Desain Retro"]
      },
      {
        id: 4,
        name: "Honda Beat 110",
        category: "Beat",
        isPopular: true,
        hourlyPrice: "Rp9.000",
        dailyPrice: "Rp65.000",
        transmission: "Matic",
        engine: "110 cc",
        passenger: "2 Orang",
        bootCapacity: "12 Liter",
        year: "2023",
        available: true,
        img: "https://i.pinimg.com/736x/28/14/c4/2814c49b1f447cab4be5665ff65cb7b9.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan", "Irit Bensin"]
      },
      {
        id: 5,
        name: "Honda PCX 160",
        category: "PCX",
        isPopular: false,
        hourlyPrice: "Rp16.000",
        dailyPrice: "Rp110.000",
        transmission: "Matic",
        engine: "160 cc",
        passenger: "2 Orang",
        bootCapacity: "30 Liter",
        year: "2024",
        available: true,
        img: "https://i.pinimg.com/1200x/fa/c8/d5/fac8d5f2ebe128a2285d449a5a63f49d.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan", "Bagasi Luas", "Keyless System"]
      },
      {
        id: 6,
        name: "Yamaha Aerox 155",
        category: "NMAX",
        isPopular: false,
        hourlyPrice: "Rp14.000",
        dailyPrice: "Rp95.000",
        transmission: "Matic",
        engine: "155 cc",
        passenger: "2 Orang",
        bootCapacity: "24.5 Liter",
        year: "2023",
        available: true,
        img: "https://i.pinimg.com/736x/e4/d0/cb/e4d0cb0c49830a91204a3f14dbee4ca3.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan", "Sporty Design"]
      },
      {
        id: 7,
        name: "Honda Vario 125",
        category: "Vario",
        isPopular: false,
        hourlyPrice: "Rp10.000",
        dailyPrice: "Rp75.000",
        transmission: "Matic",
        engine: "125 cc",
        passenger: "2 Orang",
        bootCapacity: "18 Liter",
        year: "2023",
        available: true,
        img: "https://i.pinimg.com/736x/da/c7/9d/dac79debe4d621620d23ee3e3ca3b7bc.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan"]
      },
      {
        id: 8,
        name: "Honda Supra X 125",
        category: "Supra",
        isPopular: false,
        hourlyPrice: "Rp8.000",
        dailyPrice: "Rp60.000",
        transmission: "Manual",
        engine: "125 cc",
        passenger: "2 Orang",
        bootCapacity: "7 Liter",
        year: "2022",
        available: false,
        img: "https://i.pinimg.com/736x/86/82/3f/86823f9b2701cd186b2a43c534590603.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan", "Tanggul Bensin Minimalis"]
      },
      {
        id: 9,
        name: "Yamaha Mio M3",
        category: "Mio",
        isPopular: false,
        hourlyPrice: "Rp8.000",
        dailyPrice: "Rp60.000",
        transmission: "Matic",
        engine: "125 cc",
        passenger: "2 Orang",
        bootCapacity: "10.1 Liter",
        year: "2022",
        available: true,
        img: "https://i.pinimg.com/736x/3a/e6/1a/3ae61a7861952a1c193963e3dd39f6e6.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan"]
      },
      {
        id: 10,
        name: "Yamaha Gear 125",
        category: "Mio",
        isPopular: false,
        hourlyPrice: "Rp9.000",
        dailyPrice: "Rp65.000",
        transmission: "Matic",
        engine: "125 cc",
        passenger: "2 Orang",
        bootCapacity: "18 Liter",
        year: "2023",
        available: true,
        img: "https://i.pinimg.com/1200x/cb/18/19/cb18195006e3b0799ff58baa29072a9a.jpg",
        facilities: ["2 Helm SNI", "2 Jas Hujan", "Pijakan Kaki Anak"]
      }
    ];

    // ------------------------------------------
    // TESTIMONIAL DATA (MINIMAL 6 UNITS)
    // ------------------------------------------
    const testimonials = [
      {
        name: "Rizky Pratama",
        rating: 5,
        date: "12 Agustus 2026",
        text: "Motor bersih dan kondisinya sangat terawat. Proses sewanya cepat banget, dari mendarat di stasiun langsung diantar. Highly recommended!",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop"
      },
      {
        name: "Nabila Putri",
        rating: 5,
        date: "04 Agustus 2026",
        text: "Scoopy nya mulus dan irit bensin. Pelayanan admin ramah banget waktu saya butuh perpanjangan sewa dadakan. Bakal langganan!",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
      },
      {
        name: "Dimas Anggara",
        rating: 5,
        date: "28 Juli 2026",
        text: "Sewa NMAX buat keliling Jogja 3 hari lancar jaya. Helmnya bersih tidak bau, jas hujan juga ready. Mantap JayaMotor!",
        avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=150&auto=format&fit=crop"
      },
      {
        name: "Siti Rahmawati",
        rating: 5,
        date: "15 Juli 2026",
        text: "Harga sangat terjangkau dibanding rental sebelah. Motor Vario 160-nya tarikannya enteng banget. Recomended!",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
      },
      {
        name: "Fajar Nugraha",
        rating: 5,
        date: "02 Juli 2026",
        text: "Persyaratan mudah tanpa ribet. Pelayanan fast respon via WhatsApp. Sangat membantu liburan keluarga kami.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
      },
      {
        name: "Anita Wijaya",
        rating: 5,
        date: "20 Juni 2026",
        text: "Motor diserahkan tepat waktu di lokasi hotel. Kondisi fisik dan mesin jos. JayaMotor josss!",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
      }
    ];

    // ------------------------------------------
    // FAQ DATA (MINIMAL 6 UNITS)
    // ------------------------------------------
    const faqs = [
      {
        q: "Apa saja syarat untuk menyewa motor?",
        a: "Syarat utama cukup menyertakan foto e-KTP dan SIM C yang masih berlaku, serta dokumen pendukung seperti identitas kerja/kartu mahasiswa."
      },
      {
        q: "Apakah tersedia sewa per jam?",
        a: "Ya, kami menyediakan opsi tarif per jam dengan durasi minimal rental tertentu. Sangat cocok untuk keperluan singkat."
      },
      {
        q: "Apakah bisa menyewa motor untuk beberapa hari?",
        a: "Tentu saja! Kami melayani sewa harian, mingguan, hingga bulanan dengan harga spesial promo untuk durasi panjang."
      },
      {
        q: "Apakah tersedia layanan antar jemput motor?",
        a: "Ya, kami melayani pengantaran dan penjemputan armada ke lokasi Anda (Stasiun, Hotel, Bandara) di wilayah jangkauan kami."
      },
      {
        q: "Apa yang terjadi jika masa sewa diperpanjang?",
        a: "Cukup konfirmasi kepada tim customer service kami via WhatsApp minimal 3 jam sebelum masa sewa berakhir untuk memastikan unit belum di-booking pengguna lain."
      },
      {
        q: "Bagaimana cara melakukan booking?",
        a: "Klik tombol 'Sewa Sekarang', isi formulir pesanan sederhana, lalu kirim ke WhatsApp kami. Admin akan mengonfirmasi ketersediaan unit dalam beberapa menit."
      }
    ];


    // ------------------------------------------
    // RENDER MOTOR CARDS
    // ------------------------------------------
    let activeCategory = 'Populer';

    function renderMotors(category = 'Populer') {
      const grid = document.getElementById('motor-grid');
      grid.innerHTML = '';

      let filtered = [];
      if (category === 'Populer') {
        filtered = motorData.filter(m => m.isPopular).slice(0, 4);
      } else if (category === 'Semua') {
        filtered = motorData;
      } else {
        filtered = motorData.filter(m => m.category === category);
      }

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-500">Tidak ada motor ditemukan untuk kategori ini.</div>`;
        return;
      }

      filtered.forEach(motor => {
        const card = document.createElement('div');
        card.className = "bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col justify-between group";
        
        card.innerHTML = `
          <div>
            <div class="relative h-auto lg:h-52 overflow-hidden bg-slate-100">
              <img src="${motor.img}" alt="${motor.name}" class="w-full h-full object-center object-contain object-cover group-hover:scale-105 transition duration-500" loading="lazy">
              <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${motor.available ? 'bg-emerald-500 text-white' : 'bg-slate-500 text-white'}">
                ${motor.available ? 'Tersedia' : 'Sedang Disewa'}
              </span>
              <span class="absolute top-3 right-3 bg-slate-900/80 text-white px-2.5 py-1 rounded-lg text-xs font-semibold">
                ${motor.transmission}
              </span>
            </div>
            
            <div class="p-5">
              <h3 class="text-lg font-bold text-slate-900 mb-1">${motor.name}</h3>
              <div class="text-xs text-slate-500 mb-4 flex items-center gap-2">
                <span>${motor.engine}</span> • <span>${motor.passenger}</span>
              </div>

              <div class="bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4 space-y-1">
                <div class="flex justify-between items-center text-xs text-slate-600">
                  <span>Tarif per jam:</span>
                  <span class="font-bold text-slate-900">${motor.hourlyPrice}</span>
                </div>
                <div class="flex justify-between items-center text-sm">
                  <span class="text-slate-600 font-medium">Tarif per hari:</span>
                  <span class="font-black text-amber-600 text-base">${motor.dailyPrice}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="p-5 pt-0 flex gap-2">
            <button onclick="openDetailModal(${motor.id})" class="w-1/2 border border-slate-300 hover:border-slate-400 text-slate-700 font-bold py-2.5 rounded-xl text-xs transition text-center">
              Detail
            </button>
            <button onclick="openBookingModal(${motor.id})" ${!motor.available ? 'disabled' : ''} class="w-1/2 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-slate-950 font-extrabold py-2.5 rounded-xl text-xs transition text-center shadow-sm">
              Sewa
            </button>
          </div>
        `;
        grid.appendChild(card);
      });

      lucide.createIcons();
    }

    function filterCategory(cat) {
      activeCategory = cat;
      document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.textContent.trim() === cat || (cat === 'Semua' && btn.textContent.trim() === 'Semua Motor')) {
          btn.className = "cat-btn bg-amber-500 text-slate-900 font-bold px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition shadow-sm";
        } else {
          btn.className = "cat-btn bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition";
        }
      });
      renderMotors(cat);
    }

    function applyHeroFilter() {
      const cat = document.getElementById('hero-filter-cat').value;
      const targetCat = cat === 'all' ? 'Semua' : cat;
      filterCategory(targetCat);
      document.getElementById('layanan').scrollIntoView({ behavior: 'smooth' });
    }

    // ------------------------------------------
    // DETAIL MODAL LOGIC
    // ------------------------------------------
    function openDetailModal(id) {
      const motor = motorData.find(m => m.id === id);
      if (!motor) return;

      const body = document.getElementById('detail-modal-body');
      body.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div class="rounded-2xl overflow-hidden bg-slate-100 h-64 border border-slate-200">
            <img src="${motor.img}" alt="${motor.name}" class="w-full h-full object-cover">
          </div>
          <div>
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold ${motor.available ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'} mb-2">
              ${motor.available ? 'Unit Tersedia' : 'Sedang Tersewa'}
            </span>
            <h3 class="text-2xl font-extrabold text-slate-900 mb-1">${motor.name}</h3>
            <p class="text-xs text-slate-500 mb-4">Tahun Rilis: ${motor.year} | Transmisi: ${motor.transmission}</p>

            <div class="space-y-2 text-sm text-slate-700 mb-6">
              <div class="flex justify-between border-b border-slate-100 pb-1">
                <span>Kapasitas Mesin:</span>
                <span class="font-bold">${motor.engine}</span>
              </div>
              <div class="flex justify-between border-b border-slate-100 pb-1">
                <span>Kapasitas Penumpang:</span>
                <span class="font-bold">${motor.passenger}</span>
              </div>
              <div class="flex justify-between border-b border-slate-100 pb-1">
                <span>Kapasitas Bagasi:</span>
                <span class="font-bold">${motor.bootCapacity}</span>
              </div>
              <div class="flex justify-between border-b border-slate-100 pb-1">
                <span>Harga Per Jam:</span>
                <span class="font-bold">${motor.hourlyPrice}</span>
              </div>
              <div class="flex justify-between border-b border-slate-100 pb-1">
                <span>Harga Per Hari:</span>
                <span class="font-bold text-amber-600">${motor.dailyPrice}</span>
              </div>
            </div>

            <h4 class="font-bold text-slate-900 text-sm mb-2">Fasilitas Termasuk:</h4>
            <div class="flex flex-wrap gap-2 mb-6">
              ${motor.facilities.map(f => `<span class="bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold px-2.5 py-1 rounded-lg">${f}</span>`).join('')}
            </div>

            <button onclick="closeDetailModal(); openBookingModal(${motor.id});" ${!motor.available ? 'disabled' : ''} class="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 text-slate-950 font-extrabold py-3 rounded-xl shadow transition">
              Sewa Motor Ini
            </button>
          </div>
        </div>
      `;

      const modal = document.getElementById('modal-detail');
      modal.classList.remove('opacity-0', 'pointer-events-none');
      document.body.style.overflow = 'hidden';
      lucide.createIcons();
    }

    function closeDetailModal() {
      const modal = document.getElementById('modal-detail');
      modal.classList.add('opacity-0', 'pointer-events-none');
      document.body.style.overflow = '';
    }

    // ------------------------------------------
    // BOOKING MODAL LOGIC
    // ------------------------------------------
    function populateMotorSelect(selectedId = null) {
      const select = document.getElementById('book-motor');
      select.innerHTML = '';
      motorData.forEach(m => {
        const opt = document.createElement('option');
        opt.value = m.name;
        opt.textContent = `${m.name} (${m.dailyPrice}/hari)`;
        if (selectedId && m.id === selectedId) opt.selected = true;
        select.appendChild(opt);
      });
    }

    function openBookingModal(motorId = null) {
      populateMotorSelect(motorId);
      const modal = document.getElementById('modal-booking');
      modal.classList.remove('opacity-0', 'pointer-events-none');
      document.body.style.overflow = 'hidden';
    }

    function closeBookingModal() {
      const modal = document.getElementById('modal-booking');
      modal.classList.add('opacity-0', 'pointer-events-none');
      document.body.style.overflow = '';
    }

    function handleBookingSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('book-name').value;
      const phone = document.getElementById('book-phone').value;
      const motor = document.getElementById('book-motor').value;
      const start = document.getElementById('book-start').value;
      const end = document.getElementById('book-end').value;
      const duration = document.getElementById('book-duration').value;
      const notes = document.getElementById('book-notes').value;

      const message = `Halo JayaMotor, saya ingin booking motor:\n\n` +
                      `• Nama: ${name}\n` +
                      `• No WA: ${phone}\n` +
                      `• Motor: ${motor}\n` +
                      `• Tanggal Sewa: ${start} s/d ${end}\n` +
                      `• Tipe Durasi: ${duration}\n` +
                      `• Catatan: ${notes || '-'}\n\n` +
                      `Mohon konfirmasi ketersediaannya. Terima kasih!`;

      const encoded = encodeURIComponent(message);
      window.open(`https://wa.me/6281234567890?text=${encoded}`, '_blank');
      closeBookingModal();
    }

    // ------------------------------------------
    // REAL-TIME OPERATIONAL STATUS
    // ------------------------------------------
    function checkOperationalStatus() {
      const now = new Date();
      const day = now.getDay(); // 0: Sun, 1: Mon ... 6: Sat
      const hour = now.getHours();

      let isOpen = false;
      if (day >= 1 && day <= 5) { // Mon - Fri (08:00 - 21:00)
        isOpen = hour >= 8 && hour < 21;
      } else if (day === 6) { // Sat (08:00 - 22:00)
        isOpen = hour >= 8 && hour < 22;
      } else if (day === 0) { // Sun (08:00 - 21:00)
        isOpen = hour >= 8 && hour < 21;
      }

      const badge = document.getElementById('open-status-badge');
      const dot = document.getElementById('open-status-dot');
      const text = document.getElementById('open-status-text');

      if (isOpen) {
        badge.className = "px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 border border-emerald-300";
        dot.className = "w-2 h-2 rounded-full bg-emerald-500 animate-ping";
        text.textContent = "Sedang Buka";
      } else {
        badge.className = "px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 bg-rose-100 text-rose-800 border border-rose-300";
        dot.className = "w-2 h-2 rounded-full bg-rose-500";
        text.textContent = "Saat Ini Tutup";
      }
    }

    // ------------------------------------------
    // TESTIMONIAL SLIDER LOGIC
    // ------------------------------------------
    let currentSlide = 0;
    let autoSlideTimer;

    function renderTestimonials() {
      const track = document.getElementById('testimonial-track');
      const dotsContainer = document.getElementById('testi-dots');
      track.innerHTML = '';
      dotsContainer.innerHTML = '';

      testimonials.forEach((t, i) => {
        const item = document.createElement('div');
        item.className = "w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3";
        item.innerHTML = `
          <div class="bg-slate-50 border border-slate-200 p-6 rounded-2xl h-full flex flex-col justify-between shadow-sm">
            <div>
              <div class="flex items-center gap-1 text-amber-500 mb-3">
                ${Array(t.rating).fill('<i data-lucide="star" class="w-4 h-4 fill-amber-500"></i>').join('')}
              </div>
              <p class="text-slate-700 text-sm leading-relaxed mb-6">"${t.text}"</p>
            </div>
            
            <div class="flex items-center gap-3 pt-4 border-t border-slate-200">
              <img src="${t.avatar}" alt="${t.name}" class="w-10 h-10 rounded-full object-cover">
              <div>
                <h4 class="font-bold text-slate-900 text-sm">${t.name}</h4>
                <div class="flex items-center gap-2 text-xs text-slate-500">
                  <span>${t.date}</span> • <span class="text-emerald-600 font-medium">Ulasan Google</span>
                </div>
              </div>
            </div>
          </div>
        `;
        track.appendChild(item);

        const dot = document.createElement('button');
        dot.ariaLabel = `Ke slide ${i + 1}`;
        dot.className = `w-2.5 h-2.5 rounded-full transition-all ${i === 0 ? 'bg-amber-500 w-6' : 'bg-slate-300'}`;
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
      });

      lucide.createIcons();
    }

    function updateCarousel() {
      const track = document.getElementById('testimonial-track');
      const dots = document.getElementById('testi-dots').children;
      const total = testimonials.length;
      
      let itemsPerView = 1;
      if (window.innerWidth >= 1024) itemsPerView = 3;
      else if (window.innerWidth >= 768) itemsPerView = 2;

      const maxIndex = total - itemsPerView;
      if (currentSlide > maxIndex) currentSlide = 0;
      if (currentSlide < 0) currentSlide = maxIndex;

      const percentage = (currentSlide * (100 / itemsPerView));
      track.style.transform = `translateX(-${percentage}%)`;

      Array.from(dots).forEach((dot, idx) => {
        if (idx === currentSlide) {
          dot.className = "w-6 h-2.5 rounded-full bg-amber-500 transition-all";
        } else {
          dot.className = "w-2.5 h-2.5 rounded-full bg-slate-300 transition-all";
        }
      });
    }

    function goToSlide(idx) {
      currentSlide = idx;
      updateCarousel();
    }

    function startAutoSlide() {
      autoSlideTimer = setInterval(() => {
        currentSlide++;
        updateCarousel();
      }, 4000);
    }

    function stopAutoSlide() {
      clearInterval(autoSlideTimer);
    }

    // ------------------------------------------
    // FAQ ACCORDION LOGIC
    // ------------------------------------------
    function renderFAQS() {
      const container = document.getElementById('faq-accordion');
      container.innerHTML = '';

      faqs.forEach((faq, index) => {
        const item = document.createElement('div');
        item.className = "bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm";
        item.innerHTML = `
          <button onclick="toggleFAQ(${index})" class="w-full text-left p-5 font-bold text-slate-900 flex justify-between items-center gap-4 hover:bg-slate-50 transition">
            <span>${faq.q}</span>
            <i id="faq-icon-${index}" data-lucide="plus" class="w-5 h-5 text-amber-500 flex-shrink-0 transition-transform duration-300"></i>
          </button>
          <div id="faq-ans-${index}" class="max-h-0 overflow-hidden transition-all duration-300 ease-in-out bg-slate-50/50">
            <p class="p-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
              ${faq.a}
            </p>
          </div>
        `;
        container.appendChild(item);
      });

      lucide.createIcons();
    }

    function toggleFAQ(index) {
      faqs.forEach((_, i) => {
        const ans = document.getElementById(`faq-ans-${i}`);
        const icon = document.getElementById(`faq-icon-${i}`);
        if (i === index) {
          if (ans.style.maxHeight && ans.style.maxHeight !== '0px') {
            ans.style.maxHeight = '0px';
            icon.style.transform = 'rotate(0deg)';
          } else {
            ans.style.maxHeight = ans.scrollHeight + 'px';
            icon.style.transform = 'rotate(45deg)';
          }
        } else {
          ans.style.maxHeight = '0px';
          icon.style.transform = 'rotate(0deg)';
        }
      });
    }

    // ------------------------------------------
    // MOBILE DRAWER MENU LOGIC
    // ------------------------------------------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');

    function openMobileMenu() {
      mobileDrawer.classList.remove('-translate-x-full');
      mobileOverlay.classList.remove('opacity-0', 'pointer-events-none');
      hamburgerIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
      mobileDrawer.classList.add('-translate-x-full');
      mobileOverlay.classList.add('opacity-0', 'pointer-events-none');
      hamburgerIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
      document.body.style.overflow = '';
    }

    mobileMenuBtn.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('-translate-x-full')) {
        openMobileMenu();
      } else {
        closeMobileMenu();
      }
    });

    mobileOverlay.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // ------------------------------------------
    // GLOBAL EVENT LISTENERS & INITIALIZATION
    // ------------------------------------------
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDetailModal();
        closeBookingModal();
        closeMobileMenu();
      }
    });

    document.getElementById('modal-detail').addEventListener('click', (e) => {
      if (e.target.id === 'modal-detail') closeDetailModal();
    });

    document.getElementById('modal-booking').addEventListener('click', (e) => {
      if (e.target.id === 'modal-booking') closeBookingModal();
    });

    const carouselContainer = document.getElementById('testimonial-carousel-container');
    carouselContainer.addEventListener('mouseenter', stopAutoSlide);
    carouselContainer.addEventListener('mouseleave', startAutoSlide);

    document.getElementById('testi-prev').addEventListener('click', () => {
      currentSlide--;
      updateCarousel();
    });
    document.getElementById('testi-next').addEventListener('click', () => {
      currentSlide++;
      updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);

    // Initial DOM Load Actions
    document.addEventListener('DOMContentLoaded', () => {
      renderMotors('Populer');
      renderTestimonials();
      renderFAQS();
      checkOperationalStatus();
      startAutoSlide();
    });