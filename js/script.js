// --- NETFLIX BIRTHDAY MEMORIES INTERACTION SUITE ---

// 1. Dynamic Web Audio API Sound Synthesizer
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

// Netflix "Tudum" sound effect synthesized dynamically
function playTudumSound() {
  initAudio();
  const now = audioCtx.currentTime;

  // --- Beat 1 (Low Deep Bass Impact) ---
  const osc1 = audioCtx.createOscillator();
  const gain1 = audioCtx.createGain();
  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(54, now); // Low Bb
  osc1.frequency.exponentialRampToValueAtTime(45, now + 0.5); // Slide down
  
  gain1.gain.setValueAtTime(0.001, now);
  gain1.gain.exponentialRampToValueAtTime(0.8, now + 0.08);
  gain1.gain.exponentialRampToValueAtTime(0.3, now + 0.35);
  gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

  // --- Beat 2 (Slightly Delayed Accent Bass) ---
  const osc2 = audioCtx.createOscillator();
  const gain2 = audioCtx.createGain();
  osc2.type = 'sawtooth';
  osc2.frequency.setValueAtTime(65, now + 0.12);
  osc2.frequency.exponentialRampToValueAtTime(50, now + 0.6);
  
  // Low pass filter to make the sawtooth warm and rumble-like
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(180, now);
  filter.Q.setValueAtTime(2, now);

  gain2.gain.setValueAtTime(0.001, now + 0.12);
  gain2.gain.exponentialRampToValueAtTime(0.7, now + 0.2);
  gain2.gain.exponentialRampToValueAtTime(0.2, now + 0.5);
  gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

  // --- High Metallic Swell/Chime (Vibrating Resonance) ---
  const frequencies = [220, 277.18, 329.63, 440, 554.37]; // Db, F, Ab, Db Major harmony
  frequencies.forEach((freq, index) => {
    const oscChime = audioCtx.createOscillator();
    const gainChime = audioCtx.createGain();
    
    oscChime.type = 'triangle';
    oscChime.frequency.setValueAtTime(freq + (index * 1.5), now + 0.2);
    
    gainChime.gain.setValueAtTime(0.001, now + 0.2);
    gainChime.gain.exponentialRampToValueAtTime(0.12, now + 0.35);
    gainChime.gain.linearRampToValueAtTime(0.05, now + 0.7);
    gainChime.gain.exponentialRampToValueAtTime(0.001, now + 2.0);

    oscChime.connect(gainChime);
    gainChime.connect(audioCtx.destination);
    oscChime.start(now + 0.2);
    oscChime.stop(now + 2.0);
  });

  osc1.connect(gain1);
  gain1.connect(audioCtx.destination);

  osc2.connect(filter);
  filter.connect(gain2);
  gain2.connect(audioCtx.destination);

  osc1.start(now);
  osc1.stop(now + 1.0);
  osc2.start(now + 0.12);
  osc2.stop(now + 1.1);
}

// Gentle UI Click Sound
function playClickSound() {
  initAudio();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);
  
  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start(now);
  osc.stop(now + 0.1);
}

// Soft UI Hover Tick
function playHoverSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(600, now);
  osc.frequency.exponentialRampToValueAtTime(350, now + 0.03);
  
  gain.gain.setValueAtTime(0.03, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start(now);
  osc.stop(now + 0.04);
}

// Soft synth swell on opening show details modal
function playModalSwellSound() {
  initAudio();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.linearRampToValueAtTime(330, now + 0.6);
  
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.25);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start(now);
  osc.stop(now + 0.8);
}


// 2. Data Definitions (Memory Cards & Gallery)
const memoryCards = [
  {
    id: 1,
    title: "The Beginning",
    image: "assets/images/profile.jpeg",
    cropClass: "crop-2",
    zoomClass: "zoom-1",
    filterClass: "filter-nostalgic",
    description: "That moment when we first realized we were destined to be best friends forever.",
    matchScore: 98,
    duration: "10m",
    row: "Continue Watching",
    playLink: "pages/player.html",
    tags: ["Nostalgic", "Wholesome", "Caring"]
  },
  {
    id: 2,
    title: "Battak & Me",
    image: "assets/images/us1.jpeg",
    cropClass: "crop-2",
    zoomClass: "zoom-1",
    filterClass: "filter-warm",
    description: "Double trouble! No memory is complete without our crazy inside jokes.",
    matchScore: 99,
    duration: "15m",
    row: "Continue Watching",
    playLink: "pages/player.html",
    tags: ["Inside Jokes", "Fun", "Laughter"]
  },
  {
    id: 3,
    title: "The Laugh Factory",
    image: "assets/images/profile.jpeg",
    cropClass: "crop-1",
    zoomClass: "zoom-2",
    filterClass: "filter-vivid",
    description: "Your laugh is infectious! A quick throwback to the times we just couldn't stop giggling.",
    matchScore: 96,
    duration: "8m",
    row: "Favorite Memories",
    playLink: "pages/player.html",
    tags: ["Comedy", "Giggles", "Joy"]
  },
  {
    id: 4,
    title: "Unforgettable Moments",
    image: "assets/images/us1.jpeg",
    cropClass: "crop-left",
    zoomClass: "zoom-3",
    filterClass: "filter-nostalgic",
    description: "Moments that are etched in gold. Simply thankful for every single day of this friendship.",
    matchScore: 98,
    duration: "18m",
    row: "Favorite Memories",
    playLink: "pages/player.html",
    tags: ["Deep", "Gold", "Cherished"]
  },
  {
    id: 5,
    title: "Birthday Special",
    image: "assets/images/profile.jpeg",
    cropClass: "crop-3",
    zoomClass: "zoom-1",
    filterClass: "filter-warm",
    description: "A customized streaming experience designed exclusively to celebrate your special day.",
    matchScore: 100,
    duration: "Special",
    row: "Birthday Special",
    playLink: "pages/player.html",
    tags: ["Festive", "Custom", "Special"]
  },
  {
    id: 6,
    title: "Another Chapter",
    image: "assets/images/profile.jpeg",
    cropClass: "crop-2",
    zoomClass: "zoom-3",
    filterClass: "filter-vintage",
    description: "Entering another beautiful year of life. Looking forward to making more memories together.",
    matchScore: 99,
    duration: "11m",
    row: "Birthday Special",
    playLink: "pages/player.html",
    tags: ["New Year", "Exciting", "Hopeful"]
  }
];

const galleryItems = [
  {
    id: 1,
    title: "Battak ❤️",
    desc: "A bright solo memory capturing your wonderful spirit.",
    image: "assets/images/profile.jpeg",
    sizeClass: ""
  },
  {
    id: 2,
    title: "Partners in Crime",
    desc: "Through laughs, conversations, and everyday fun.",
    image: "assets/images/us1.jpeg",
    sizeClass: "gallery_item_wide"
  },
  {
    id: 3,
    title: "Nostalgic Moments",
    desc: "Candid smiles that say everything about our friendship.",
    image: "assets/images/profile.jpeg",
    sizeClass: "gallery_item_tall"
  },
  {
    id: 4,
    title: "Unforgettable Memories",
    desc: "A look back at our favorite moments together.",
    image: "assets/images/us1.jpeg",
    sizeClass: ""
  }
];


// 3. Loader & Page Transitions
window.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader-screen');
  const profileScreen = document.getElementById('profile-screen');
  const mainContent = document.getElementById('main-site-content');
  const profileBtn = document.getElementById('profile-select-btn');
  const transitionFlash = document.getElementById('screen-transition-flash');

  // Cinematic loader fade to Profile screen after 2.2s
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
      profileScreen.style.display = 'flex';
      setTimeout(() => {
        profileScreen.style.opacity = '1';
      }, 50);
    }, 800);
  }, 2200);

  // Profile click transition to homepage
  profileBtn.addEventListener('click', (e) => {
    e.preventDefault();
    playTudumSound();

    profileBtn.style.transform = 'scale(1.15)';
    profileBtn.style.transition = 'transform 0.4s ease';

    setTimeout(() => {
      transitionFlash.style.opacity = '0.9';
      
      setTimeout(() => {
        profileScreen.style.display = 'none';
        mainContent.style.display = 'block';
        
        buildRows();
        buildGallery();
        initParticles();
        initHeroMuteControl();
        initDetailsModalControls();

        setTimeout(() => {
          mainContent.style.opacity = '1';
          transitionFlash.style.opacity = '0';
        }, 100);
      }, 500);
    }, 600);
  });
});


// 4. Scroll Header Backdrop & Parallax
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  const bannerContent = document.getElementById('banner_contents');
  const scrollY = window.scrollY;

  if (scrollY > 50) {
    nav.classList.add('active');
  } else {
    nav.classList.remove('active');
  }

  if (bannerContent && scrollY < 600) {
    bannerContent.style.transform = `translateY(${scrollY * 0.25}px)`;
    bannerContent.style.opacity = 1 - (scrollY / 500);
  }
});


// 5. Dynamic Row and Card Population
function buildRows() {
  const rowsContainer = document.getElementById('headrow');
  rowsContainer.innerHTML = '';

  const rowTitles = [
    "Continue Watching",
    "Favorite Memories",
    "Birthday Special"
  ];

  rowTitles.forEach((rowTitle, rowIndex) => {
    const rowData = memoryCards.filter(card => card.row === rowTitle);
    if (rowData.length === 0) return;

    const rowEl = document.createElement('div');
    rowEl.className = 'row';

    // Header container with title and paging dashes
    const rowHeader = document.createElement('div');
    rowHeader.className = 'row_header';

    const titleEl = document.createElement('h2');
    titleEl.className = 'row_title';
    titleEl.innerText = rowTitle;
    rowHeader.appendChild(titleEl);

    // Dynamic slide indicators (dashes)
    const indicators = document.createElement('div');
    indicators.className = 'row_indicators';
    indicators.innerHTML = `
      <div class="indicator_bar active"></div>
      <div class="indicator_bar"></div>
      <div class="indicator_bar"></div>
    `;
    rowHeader.appendChild(indicators);
    rowEl.appendChild(rowHeader);

    const postersContainer = document.createElement('div');
    postersContainer.className = 'row_posters_container';

    // Left Navigation Arrow
    const btnLeft = document.createElement('button');
    btnLeft.className = 'row_nav_btn row_nav_btn_left';
    btnLeft.innerHTML = `<img src="assets/icons/previous.svg" alt="Left">`;
    postersContainer.appendChild(btnLeft);

    // Posters slider list
    const postersList = document.createElement('div');
    postersList.className = 'row_posters';
    
    rowData.forEach(card => {
      const cardWrapper = document.createElement('div');
      cardWrapper.className = 'card_wrapper';
      cardWrapper.setAttribute('data-card-id', card.id);

      cardWrapper.innerHTML = `
        <div class="card_inner">
          <img src="${card.image}" class="card_img ${card.cropClass} ${card.zoomClass} ${card.filterClass}" alt="${card.title}">
          <div class="card_overlay_gradient"></div>
        </div>
        <div class="card_popover">
          <div class="card_popover_img_wrapper">
            <img src="${card.image}" class="card_popover_img ${card.cropClass} ${card.zoomClass} ${card.filterClass}" alt="${card.title}">
          </div>
          <div class="card_popover_body">
            <div class="card_popover_controls">
              <div class="card_popover_left_controls">
                <a href="${card.playLink}" class="card_popover_btn card_popover_btn_play">
                  <img src="assets/icons/play.svg" alt="Play">
                </a>
                <button class="card_popover_btn btn-add-list">
                  <img src="assets/icons/plus.svg" alt="Add">
                </button>
              </div>
              <button class="card_popover_btn btn-info-card">
                <img src="assets/icons/info.svg" alt="Info">
              </button>
            </div>
            <div class="card_popover_info">
              <span class="match_score">${card.matchScore}% Match</span>
              <span class="age_rating">PG-Friendship</span>
              <span class="hd_badge">HD</span>
              <span class="duration_tag">${card.duration}</span>
            </div>
            <h4 class="card_popover_title">${card.title}</h4>
            <p class="card_popover_desc">${card.description}</p>
            <div class="card_popover_tags">
              ${card.tags.map(tag => `<span>${tag}</span>`).join('')}
            </div>
          </div>
        </div>
      `;

      postersList.appendChild(cardWrapper);
    });

    postersContainer.appendChild(postersList);

    // Right Navigation Arrow
    const btnRight = document.createElement('button');
    btnRight.className = 'row_nav_btn row_nav_btn_right';
    btnRight.innerHTML = `<img src="assets/icons/next.svg" alt="Right">`;
    postersContainer.appendChild(btnRight);

    rowEl.appendChild(postersContainer);
    rowsContainer.appendChild(rowEl);

    // Slider Scroll Click Triggers
    btnLeft.addEventListener('click', () => {
      playClickSound();
      postersList.scrollBy({ left: -400, behavior: 'smooth' });
    });

    btnRight.addEventListener('click', () => {
      playClickSound();
      postersList.scrollBy({ left: 400, behavior: 'smooth' });
    });

    // Carousel scroll-active page dots
    postersList.addEventListener('scroll', () => {
      const scrollWidth = postersList.scrollWidth - postersList.clientWidth;
      if (scrollWidth <= 0) return;
      const pct = postersList.scrollLeft / scrollWidth;
      const bars = indicators.querySelectorAll('.indicator_bar');
      
      bars.forEach(b => b.classList.remove('active'));
      if (pct < 0.3) {
        bars[0].classList.add('active');
      } else if (pct < 0.7) {
        bars[1].classList.add('active');
      } else {
        bars[2].classList.add('active');
      }
    });
  });

  setupCardHoverListeners();
}

function setupCardHoverListeners() {
  const cards = document.querySelectorAll('.card_wrapper');
  let hoverTimeout = null;

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      hoverTimeout = setTimeout(() => {
        playHoverSound();

        const rect = card.getBoundingClientRect();
        const popover = card.querySelector('.card_popover');
        
        card.classList.add('hovered');

        // Align boundaries
        if (rect.left < 50) {
          popover.style.transformOrigin = 'left center';
          popover.style.left = '20px';
        } else if (window.innerWidth - rect.right < 50) {
          popover.style.transformOrigin = 'right center';
          popover.style.left = 'auto';
          popover.style.right = '20px';
        } else {
          popover.style.transformOrigin = 'center center';
          popover.style.left = '0';
          popover.style.right = 'auto';
        }
      }, 350);
    });

    card.addEventListener('mouseleave', () => {
      clearTimeout(hoverTimeout);
      card.classList.remove('hovered');
    });

    // Add list toggler checkmark feedback
    const addBtn = card.querySelector('.btn-add-list');
    addBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSound();
      const img = addBtn.querySelector('img');
      if (img.src.includes('plus.svg')) {
        img.src = 'assets/icons/check.svg';
        addBtn.style.backgroundColor = 'var(--primary-color)';
        addBtn.style.borderColor = 'var(--primary-color)';
      } else {
        img.src = 'assets/icons/plus.svg';
        addBtn.style.backgroundColor = 'transparent';
        addBtn.style.borderColor = 'rgba(255,255,255,0.4)';
      }
    });

    // Info button opens Netflix More Info Details Modal
    const infoBtn = card.querySelector('.btn-info-card');
    infoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSound();
      openDetailsModal();
    });

    const playBtn = card.querySelector('.card_popover_btn_play');
    playBtn.addEventListener('click', () => {
      playClickSound();
    });
  });
}


// 6. Photo Gallery and Lightbox Controller
let currentGalleryIndex = 0;

function buildGallery() {
  const galleryGrid = document.getElementById('gallery-grid-container');
  galleryGrid.innerHTML = '';

  galleryItems.forEach((item, index) => {
    const itemEl = document.createElement('div');
    itemEl.className = `gallery_item ${item.sizeClass}`;
    itemEl.setAttribute('data-index', index);

    itemEl.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="gallery_overlay">
        <img src="assets/icons/gallery.svg" class="gallery_overlay_icon" alt="View Icon">
        <div class="gallery_overlay_title">${item.title}</div>
        <div class="gallery_overlay_desc">${item.desc}</div>
      </div>
    `;

    itemEl.addEventListener('click', () => {
      playClickSound();
      openLightbox(index);
    });

    galleryGrid.appendChild(itemEl);
  });
}

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  currentGalleryIndex = index;
  updateLightboxContent();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightboxContent() {
  const mainImg = document.getElementById('lightbox-main-img');
  const title = document.getElementById('lightbox-title');
  const desc = document.getElementById('lightbox-desc');
  const item = galleryItems[currentGalleryIndex];

  mainImg.style.opacity = '0';
  mainImg.style.transform = 'scale(0.95)';

  setTimeout(() => {
    mainImg.src = item.image;
    mainImg.alt = item.title;
    title.innerText = item.title;
    desc.innerText = item.desc;
    
    mainImg.onload = () => {
      mainImg.style.opacity = '1';
      mainImg.style.transform = 'scale(1)';
    };
  }, 150);
}

// Lightbox Listeners
document.getElementById('lightbox-close-btn').addEventListener('click', () => {
  playClickSound();
  closeLightbox();
});

document.getElementById('lightbox-prev-btn').addEventListener('click', (e) => {
  e.stopPropagation();
  playClickSound();
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
  updateLightboxContent();
});

document.getElementById('lightbox-next-btn').addEventListener('click', (e) => {
  e.stopPropagation();
  playClickSound();
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
  updateLightboxContent();
});

document.getElementById('lightbox').addEventListener('click', () => {
  closeLightbox();
});

document.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox.classList.contains('active')) return;

  if (e.key === 'Escape') {
    closeLightbox();
  } else if (e.key === 'ArrowRight') {
    playHoverSound();
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
    updateLightboxContent();
  } else if (e.key === 'ArrowLeft') {
    playHoverSound();
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightboxContent();
  }
});


// 7. General Nav Links and Hero Interactions
document.getElementById('hero-play-btn').addEventListener('click', () => {
  playClickSound();
});

document.getElementById('nav-logo-click').addEventListener('click', (e) => {
  e.preventDefault();
  playClickSound();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('avatar-click').addEventListener('click', () => {
  playClickSound();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('menu-home').addEventListener('click', (e) => {
  e.preventDefault();
  playClickSound();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('menu-memories').addEventListener('click', () => {
  playClickSound();
});

document.getElementById('menu-gallery').addEventListener('click', () => {
  playClickSound();
});

document.getElementById('menu-about').addEventListener('click', (e) => {
  e.preventDefault();
  playClickSound();
  openDetailsModal();
});


// 8. Hero Volume Control
let heroMuted = false;
function initHeroMuteControl() {
  const muteBtn = document.getElementById('banner-mute-btn');
  const muteIcon = document.getElementById('banner-mute-icon');

  if (muteBtn) {
    muteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSound();
      heroMuted = !heroMuted;
      if (heroMuted) {
        muteIcon.src = 'assets/icons/mute.svg';
      } else {
        muteIcon.src = 'assets/icons/volume.svg';
      }
    });
  }
}


// 9. Netflix Show Details Modal Logic
function initDetailsModalControls() {
  const modal = document.getElementById('details-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const infoBtn = document.getElementById('hero-info-btn');

  if (infoBtn) {
    infoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      playClickSound();
      openDetailsModal();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSound();
      closeDetailsModal();
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        playClickSound();
        closeDetailsModal();
      }
    });
  }

  // Quick Action Toggles inside Modal
  const addBtn = document.getElementById('modal-add-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      playClickSound();
      const img = addBtn.querySelector('img');
      if (img.src.includes('plus.svg')) {
        img.src = 'assets/icons/check.svg';
        addBtn.style.backgroundColor = 'var(--primary-color)';
        addBtn.style.borderColor = 'var(--primary-color)';
      } else {
        img.src = 'assets/icons/plus.svg';
        addBtn.style.backgroundColor = 'rgba(42, 42, 42, 0.6)';
        addBtn.style.borderColor = 'rgba(255, 255, 255, 0.5)';
      }
    });
  }

  const likeBtn = document.getElementById('modal-like-btn');
  if (likeBtn) {
    likeBtn.addEventListener('click', () => {
      playClickSound();
      likeBtn.style.transform = 'scale(1.1)';
      setTimeout(() => { likeBtn.style.transform = 'scale(1)'; }, 150);
    });
  }

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeDetailsModal();
    }
  });
}

function openDetailsModal() {
  const modal = document.getElementById('details-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  playModalSwellSound();
  buildMoreLikeThis();
}

function closeDetailsModal() {
  const modal = document.getElementById('details-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function buildMoreLikeThis() {
  const grid = document.getElementById('more-like-this-grid');
  grid.innerHTML = '';

  // Show 6 alternative items in modal details
  const selection = memoryCards.slice(0, 6);

  selection.forEach(card => {
    const cardEl = document.createElement('div');
    cardEl.className = 'more_card';

    cardEl.innerHTML = `
      <div class="more_card_img_wrapper">
        <img src="${card.image}" class="more_card_img ${card.cropClass} ${card.zoomClass} ${card.filterClass}" alt="${card.title}">
        <div class="card_overlay_gradient"></div>
      </div>
      <div class="more_card_body">
        <div class="more_card_meta">
          <div>
            <span class="match_score">${card.matchScore}% Match</span>
            <span class="age_rating" style="margin-left: 6px;">PG-Friendship</span>
          </div>
          <a href="${card.playLink}" class="card_popover_btn card_popover_btn_play" style="width: 32px; height: 32px; border: none;">
            <img src="assets/icons/play.svg" alt="Play" style="width: 12px; height: 12px;">
          </a>
        </div>
        <h4 class="more_card_title">${card.title}</h4>
        <p class="more_card_desc">${card.description}</p>
      </div>
    `;

    cardEl.addEventListener('click', (e) => {
      // Prevent navigation if clicking play specifically (handled by link)
      if (!e.target.closest('.card_popover_btn_play')) {
        playClickSound();
        window.location.href = card.playLink;
      }
    });

    grid.appendChild(cardEl);
  });
}


// 10. Floating Particles Background Canvas Animation
let particles = [];
let animationFrameId = null;

function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  particles = [];
  const maxParticles = 60;

  for (let i = 0; i < maxParticles; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height + canvas.height,
      radius: Math.random() * 3 + 1,
      opacity: Math.random() * 0.15 + 0.05,
      speedY: -(Math.random() * 0.6 + 0.2),
      speedX: (Math.random() * 0.3 - 0.15),
      color: Math.random() > 0.6 ? '#E50914' : '#ffffff'
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      ctx.fill();

      p.y += p.speedY;
      p.x += p.speedX;

      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
    });

    ctx.globalAlpha = 1.0;
    animationFrameId = requestAnimationFrame(animate);
  }

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
  
  animate();
}
