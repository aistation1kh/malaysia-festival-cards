const FESTIVALS = {
  raya: {
    id: 'raya',
    name: 'Hari Raya Aidilfitri',
    shortName: 'Hari Raya',
    icon: '🌙',
    subtitle: 'Selamat Hari Raya',
    tagline: 'Maaf Zahir & Batin',
    audioSrc: 'audio/raya.mp3',
    defaultWish:
      'May this joyous Aidilfitri fill your home with peace, forgiveness, laughter, and endless blessings.',
    particles: ['🌙', '✨', '⭐', '🕌'],
    melody: [293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 261.63]
  },
  cny: {
    id: 'cny',
    name: 'Chinese New Year',
    shortName: 'Chinese New Year',
    icon: '🏮',
    subtitle: 'Gong Xi Fa Cai',
    tagline: 'Wishing You Prosperity & Joy',
    audioSrc: 'audio/cny.mp3',
    defaultWish:
      'Wishing you and your family abundant health, happiness, harmony, and great prosperity in the new year!',
    particles: ['🏮', '✨', '🌸', '🧧'],
    melody: [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66]
  },
  deepavali: {
    id: 'deepavali',
    name: 'Deepavali',
    shortName: 'Deepavali',
    icon: '🪔',
    subtitle: 'Happy Deepavali',
    tagline: 'Festival of Lights',
    audioSrc: 'audio/deepavali.mp3',
    defaultWish:
      'May the warm glow of every diya brighten your life with peace, prosperity, and sweet moments with loved ones.',
    particles: ['🪔', '✨', '🌟', '🌺'],
    melody: [261.63, 277.18, 329.63, 349.23, 392.0, 349.23, 329.63, 277.18]
  },
  christmas: {
    id: 'christmas',
    name: 'Christmas',
    shortName: 'Christmas',
    icon: '🎄',
    subtitle: 'Merry Christmas',
    tagline: 'Peace, Love & Joy',
    audioSrc: 'audio/christmas.mp3',
    defaultWish:
      'Sending you warm wishes for a magical Christmas filled with love, laughter, and wonderful memories.',
    particles: ['❄️', '✨', '⭐', '🎁'],
    melody: [329.63, 329.63, 329.63, 392.0, 261.63, 293.66, 329.63, 392.0]
  },
  gawai: {
    id: 'gawai',
    name: 'Gawai / Kaamatan',
    shortName: 'Gawai / Kaamatan',
    icon: '🌾',
    subtitle: 'Gayu Guru Gerai Nyamai',
    tagline: 'Kotobian Tadau Tagazo Do Kaamatan',
    audioSrc: 'audio/gawai.mp3',
    defaultWish:
      'Celebrating a bountiful harvest! May the year ahead bring good health, unity, and abundant blessings.',
    particles: ['🌾', '✨', '🌟', '🎶'],
    melody: [293.66, 349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 349.23]
  },
  merdeka: {
    id: 'merdeka',
    name: 'Merdeka & Malaysia Day',
    shortName: 'Merdeka Day',
    icon: '🇲🇾',
    subtitle: 'Selamat Hari Merdeka',
    tagline: 'Unity in Diversity',
    audioSrc: 'audio/merdeka.mp3',
    defaultWish:
      'Celebrating the spirit of unity, peace, and pride that brings all Malaysians together. Happy celebration!',
    particles: ['🎆', '✨', '⭐', '🎇'],
    melody: [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 392.0]
  }
};

let selectedFestival = 'raya';
let uploadedPhotoDataUrl = '';
let audioCtx = null;
let musicTimer = null;
let mp3Player = null;
let activeAudioMode = 'none'; // 'mp3' | 'synth' | 'none'
let isMusicPlaying = false;
let isTestPlaying = false;
let noteIndex = 0;

// Elements
const builderView = document.getElementById('builderView');
const previewView = document.getElementById('previewView');
const festivalGrid = document.getElementById('festivalGrid');
const builderAudioStatus = document.getElementById('builderAudioStatus');
const testAudioBtn = document.getElementById('testAudioBtn');
const toInput = document.getElementById('toInput');
const fromInput = document.getElementById('fromInput');
const wishInput = document.getElementById('wishInput');
const photoInput = document.getElementById('photoInput');
const clearPhotoBtn = document.getElementById('clearPhotoBtn');
const autoWishBtn = document.getElementById('autoWishBtn');
const generateBtn = document.getElementById('generateBtn');

const editBtn = document.getElementById('editBtn');
const audioSourceBadge = document.getElementById('audioSourceBadge');
const musicToggleBtn = document.getElementById('musicToggleBtn');
const musicIcon = document.getElementById('musicIcon');
const musicLabel = document.getElementById('musicLabel');

const festivalCard = document.getElementById('festivalCard');
const particleLayer = document.getElementById('particleLayer');
const cardIcon = document.getElementById('cardIcon');
const cardSubtitle = document.getElementById('cardSubtitle');
const cardTitle = document.getElementById('cardTitle');
const cardTo = document.getElementById('cardTo');
const cardWish = document.getElementById('cardWish');
const cardFrom = document.getElementById('cardFrom');
const cardTagline = document.getElementById('cardTagline');
const cardPhotoWrap = document.getElementById('cardPhotoWrap');
const cardPhoto = document.getElementById('cardPhoto');

const downloadBtn = document.getElementById('downloadBtn');
const nativeShareBtn = document.getElementById('nativeShareBtn');
const whatsappBtn = document.getElementById('whatsappBtn');
const copyLinkBtn = document.getElementById('copyLinkBtn');
const statusToast = document.getElementById('statusToast');

function showToast(msg) {
  statusToast.textContent = msg;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    statusToast.textContent = '';
  }, 3200);
}

function setAudioBadge(mode) {
  activeAudioMode = mode;
  if (!audioSourceBadge) return;
  if (mode === 'mp3') {
    audioSourceBadge.textContent = 'MP3';
    audioSourceBadge.title = 'Playing festival MP3 from audio/';
  } else if (mode === 'synth') {
    audioSourceBadge.textContent = 'Synth';
    audioSourceBadge.title = 'Fallback Web Audio melody (MP3 not found)';
  } else {
    audioSourceBadge.textContent = 'Auto';
    audioSourceBadge.title = 'Tries audio/<festival>.mp3 first, then Web Audio';
  }
}

function updateTestButtonLabel() {
  if (!testAudioBtn) return;
  testAudioBtn.textContent = isTestPlaying ? '⏹ Stop Test' : '▶ Test Audio';
}

function probeAudioFile(src) {
  return new Promise((resolve) => {
    const probe = new Audio();
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      probe.removeAttribute('src');
      probe.load();
      resolve(ok);
    };
    const timeout = setTimeout(() => finish(false), 2500);
    probe.preload = 'metadata';
    probe.addEventListener('canplaythrough', () => {
      clearTimeout(timeout);
      finish(true);
    }, { once: true });
    probe.addEventListener('loadedmetadata', () => {
      clearTimeout(timeout);
      finish(true);
    }, { once: true });
    probe.addEventListener('error', () => {
      clearTimeout(timeout);
      finish(false);
    }, { once: true });
    probe.src = src;
  });
}

async function checkBuilderAudioStatus() {
  const fest = FESTIVALS[selectedFestival] || FESTIVALS.raya;
  if (!builderAudioStatus) return;
  builderAudioStatus.textContent = `Checking ${fest.audioSrc}…`;
  builderAudioStatus.style.color = '#cbd5e1';

  const hasMp3 = await probeAudioFile(fest.audioSrc);
  if (hasMp3) {
    builderAudioStatus.textContent = `✅ Found ${fest.audioSrc} (ready to play)`;
    builderAudioStatus.style.color = '#86efac';
  } else {
    builderAudioStatus.textContent = `⚠️ ${fest.audioSrc} not found — will use Web Audio fallback`;
    builderAudioStatus.style.color = '#fde68a';
  }
}

function renderFestivalSelector() {
  festivalGrid.innerHTML = '';
  Object.values(FESTIVALS).forEach((fest) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `festival-pill${fest.id === selectedFestival ? ' active' : ''}`;
    btn.innerHTML = `<span class="pill-emoji">${fest.icon}</span><span>${fest.shortName}</span>`;
    btn.addEventListener('click', () => {
      stopMusic();
      selectedFestival = fest.id;
      renderFestivalSelector();
      checkBuilderAudioStatus();
      if (!wishInput.value.trim()) {
        wishInput.value = fest.defaultWish;
      }
    });
    festivalGrid.appendChild(btn);
  });
}

function spawnParticles(emojis) {
  particleLayer.innerHTML = '';
  for (let i = 0; i < 14; i++) {
    const span = document.createElement('span');
    span.className = 'particle';
    span.textContent = emojis[i % emojis.length];
    span.style.left = `${(i * 7 + (i % 3) * 4) % 94}%`;
    span.style.fontSize = `${1 + (i % 3) * 0.35}rem`;
    span.style.animationDuration = `${7 + (i % 5) * 1.8}s`;
    span.style.animationDelay = `${-(i * 0.9)}s`;
    particleLayer.appendChild(span);
  }
}

function updateCardContent() {
  const fest = FESTIVALS[selectedFestival] || FESTIVALS.raya;
  festivalCard.setAttribute('data-festival', fest.id);
  cardIcon.textContent = fest.icon;
  cardSubtitle.textContent = fest.subtitle;
  cardTitle.textContent = fest.name;
  cardTagline.textContent = fest.tagline;

  cardTo.textContent = toInput.value.trim() || 'Dear Friend';
  cardWish.textContent = wishInput.value.trim() || fest.defaultWish;
  cardFrom.textContent = fromInput.value.trim() || 'Warm Wishes';

  if (uploadedPhotoDataUrl) {
    cardPhoto.src = uploadedPhotoDataUrl;
    cardPhotoWrap.classList.remove('hidden');
  } else {
    cardPhotoWrap.classList.add('hidden');
    cardPhoto.removeAttribute('src');
  }

  spawnParticles(fest.particles);
}

function buildShareUrl() {
  const params = new URLSearchParams({
    f: selectedFestival,
    to: toInput.value.trim(),
    from: fromInput.value.trim(),
    msg: wishInput.value.trim() || FESTIVALS[selectedFestival].defaultWish
  });
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

/* Browser-safe Web Audio Ambient Melody (Fallback) */
function playSoftNote(freq) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.07, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.95);
}

function startSynthFallback(fest) {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  isMusicPlaying = true;
  noteIndex = 0;
  setAudioBadge('synth');
  playSoftNote(fest.melody[noteIndex % fest.melody.length]);
  musicTimer = setInterval(() => {
    noteIndex += 1;
    playSoftNote(fest.melody[noteIndex % fest.melody.length]);
  }, 560);
  musicIcon.textContent = '🔊';
  musicLabel.textContent = 'Mute Music';
  musicToggleBtn.setAttribute('aria-pressed', 'true');
}

async function startMusic(fromBuilderTest = false) {
  const fest = FESTIVALS[selectedFestival] || FESTIVALS.raya;
  stopMusic();

  if (fest.audioSrc) {
    const hasMp3 = await probeAudioFile(fest.audioSrc);
    if (hasMp3) {
      const player = new Audio(fest.audioSrc);
      player.loop = true;
      player.volume = 0.75;
      mp3Player = player;
      player.addEventListener('error', () => {
        if (isMusicPlaying && activeAudioMode === 'mp3') {
          startSynthFallback(fest);
          if (!fromBuilderTest) {
            showToast('MP3 playback interrupted—switched to Web Audio melody.');
          }
        }
      });

      try {
        await player.play();
        isMusicPlaying = true;
        isTestPlaying = fromBuilderTest;
        setAudioBadge('mp3');
        musicIcon.textContent = '🔊';
        musicLabel.textContent = 'Mute Music';
        musicToggleBtn.setAttribute('aria-pressed', 'true');
        updateTestButtonLabel();
        if (fromBuilderTest && builderAudioStatus) {
          builderAudioStatus.textContent = `🔊 Playing ${fest.audioSrc}`;
          builderAudioStatus.style.color = '#86efac';
        }
        return;
      } catch (_) {
        mp3Player = null;
      }
    }
  }

  startSynthFallback(fest);
  isTestPlaying = fromBuilderTest;
  updateTestButtonLabel();
  if (fromBuilderTest && builderAudioStatus) {
    builderAudioStatus.textContent = `🔊 Playing Web Audio fallback (${fest.audioSrc} missing)`;
    builderAudioStatus.style.color = '#fde68a';
  } else {
    showToast(`No ${fest.audioSrc} found—playing Web Audio melody.`);
  }
}

function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  if (mp3Player) {
    mp3Player.pause();
    mp3Player.currentTime = 0;
    mp3Player.removeAttribute('src');
    mp3Player.load();
    mp3Player = null;
  }
  isMusicPlaying = false;
  isTestPlaying = false;
  setAudioBadge('none');
  musicIcon.textContent = '🔇';
  musicLabel.textContent = 'Play Music';
  musicToggleBtn.setAttribute('aria-pressed', 'false');
  updateTestButtonLabel();
}

function openPreview(autoPlayMusic = false) {
  updateCardContent();
  builderView.classList.add('hidden');
  previewView.classList.remove('hidden');
  if (autoPlayMusic) {
    startMusic(false);
  }
}

/* Event Listeners */
if (testAudioBtn) {
  testAudioBtn.addEventListener('click', () => {
    if (isTestPlaying) {
      stopMusic();
      checkBuilderAudioStatus();
    } else {
      startMusic(true);
    }
  });
}

autoWishBtn.addEventListener('click', () => {
  wishInput.value = FESTIVALS[selectedFestival].defaultWish;
});

photoInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    uploadedPhotoDataUrl = reader.result;
    clearPhotoBtn.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

clearPhotoBtn.addEventListener('click', () => {
  uploadedPhotoDataUrl = '';
  photoInput.value = '';
  clearPhotoBtn.classList.add('hidden');
});

generateBtn.addEventListener('click', () => {
  openPreview(true);
});

editBtn.addEventListener('click', () => {
  stopMusic();
  previewView.classList.add('hidden');
  builderView.classList.remove('hidden');
  checkBuilderAudioStatus();
});

musicToggleBtn.addEventListener('click', () => {
  if (isMusicPlaying) {
    stopMusic();
  } else {
    startMusic(false);
  }
});

downloadBtn.addEventListener('click', async () => {
  if (typeof html2canvas === 'undefined') {
    showToast('Export tool still loading—please try again in a second.');
    return;
  }
  showToast('Generating 9:16 PNG...');
  try {
    const canvas = await html2canvas(festivalCard, {
      scale: 3,
      useCORS: true,
      backgroundColor: null
    });
    const link = document.createElement('a');
    link.download = `${selectedFestival}-greeting-card-9x16.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Card downloaded!');
  } catch (err) {
    showToast('Could not export image. Please try again.');
  }
});

nativeShareBtn.addEventListener('click', async () => {
  const url = buildShareUrl();
  const fest = FESTIVALS[selectedFestival];
  const shareText = `${fest.subtitle}! Open my festival greeting card:`;
  if (navigator.share) {
    try {
      await navigator.share({ title: fest.name, text: shareText, url });
    } catch (_) {
      // user cancelled
    }
  } else {
    await navigator.clipboard.writeText(url);
    showToast('Share link copied to clipboard!');
  }
});

whatsappBtn.addEventListener('click', () => {
  const url = buildShareUrl();
  const fest = FESTIVALS[selectedFestival];
  const text = `${fest.icon} ${fest.subtitle}! Open your 9:16 greeting card here:\n${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

copyLinkBtn.addEventListener('click', async () => {
  const url = buildShareUrl();
  try {
    await navigator.clipboard.writeText(url);
    showToast('Shareable link copied!');
  } catch (_) {
    showToast('Copy failed—copy the link from the address bar.');
  }
});

/* Auto-open shared links straight into 9:16 preview */
function initFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const f = params.get('f');
  if (f && FESTIVALS[f]) {
    selectedFestival = f;
    toInput.value = params.get('to') || '';
    fromInput.value = params.get('from') || '';
    wishInput.value = params.get('msg') || FESTIVALS[f].defaultWish;
    renderFestivalSelector();
    openPreview(false);
  } else {
    wishInput.value = FESTIVALS[selectedFestival].defaultWish;
    renderFestivalSelector();
    checkBuilderAudioStatus();
  }
}

initFromUrl();
