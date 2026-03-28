// ===== NO BUTTON RESPONSES =====
const noResponses = [
  "Are you sure? 😭",
  "Please na 🥺",
  "Ek hug se kya ho jayega 😢",
  "Itna bhi kya attitude 😂",
  "Maan jao na yaar 🤗",
  "Cute log mana nahi karte 😏",
  "Last warning 😭",
  "Soch lo dobara 😶",
  "Dil toot jayega 💔",
  "Final chance 😭",
  "Ab to maan jao 😤",
  "Bas ek hug 😭",
  "Pleaseeeee 🥺",
  "Sach me last 😭",
];

let noClickCount = 0;
let musicStarted = false;
let musicIndicator = null;

// ===== MUSIC SYSTEM (Web Audio API - works offline, no files needed) =====
let audioCtx = null;
let masterGain = null;
let melodyTimer = null;
let isPlaying = false;

function startMusic() {
  if (musicStarted) return;
  musicStarted = true;

  // Create audio context on user gesture (required by browsers)
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.3;
  masterGain.connect(audioCtx.destination);
  isPlaying = true;

  playRomanticMelody();

  // Create music indicator
  musicIndicator = document.createElement("div");
  musicIndicator.className = "music-indicator";
  musicIndicator.id = "musicIndicator";
  musicIndicator.innerHTML = `
    <div class="music-bars">
      <div class="music-bar"></div>
      <div class="music-bar"></div>
      <div class="music-bar"></div>
      <div class="music-bar"></div>
    </div>
    <span>♪ Playing</span>
  `;
  musicIndicator.onclick = toggleMusic;
  document.body.appendChild(musicIndicator);
}

// Play a single soft note
function playTone(freq, startTime, duration, type, vol) {
  if (!audioCtx || !isPlaying) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;

  // Soft envelope: fade in, sustain, fade out
  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.linearRampToValueAtTime(vol, startTime + 0.06);
  gain.gain.setValueAtTime(vol * 0.8, startTime + duration * 0.7);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
}

// Play a chord (multiple notes together)
function playChord(frequencies, startTime, duration, vol) {
  frequencies.forEach((f) => {
    playTone(f, startTime, duration, "sine", vol);
    // Add slight detuned layer for warmth
    playTone(f * 1.002, startTime, duration, "sine", vol * 0.3);
  });
}

function playRomanticMelody() {
  if (!audioCtx || !isPlaying) return;

  const now = audioCtx.currentTime;
  const tempo = 0.55; // seconds per beat

  // ===== Beautiful romantic melody in C major =====
  // Melody line (right hand - piano feel)
  const melody = [
    // Phrase 1: Tender opening
    { n: 523.25, t: 0,   d: 1.5 },  // C5
    { n: 493.88, t: 1.5, d: 0.5 },  // B4
    { n: 440.00, t: 2,   d: 1.0 },  // A4
    { n: 392.00, t: 3,   d: 1.5 },  // G4
    { n: 440.00, t: 4.5, d: 0.5 },  // A4
    { n: 392.00, t: 5,   d: 1.0 },  // G4
    { n: 349.23, t: 6,   d: 0.5 },  // F4
    { n: 329.63, t: 6.5, d: 1.5 },  // E4

    // Phrase 2: Rising emotion
    { n: 349.23, t: 8,   d: 1.0 },  // F4
    { n: 392.00, t: 9,   d: 0.5 },  // G4
    { n: 440.00, t: 9.5, d: 1.5 },  // A4
    { n: 523.25, t: 11,  d: 1.0 },  // C5
    { n: 493.88, t: 12,  d: 0.5 },  // B4
    { n: 440.00, t: 12.5,d: 1.0 },  // A4
    { n: 392.00, t: 13.5,d: 0.5 },  // G4
    { n: 349.23, t: 14,  d: 2.0 },  // F4

    // Phrase 3: Climax
    { n: 523.25, t: 16,  d: 1.0 },  // C5
    { n: 587.33, t: 17,  d: 1.0 },  // D5
    { n: 659.25, t: 18,  d: 1.5 },  // E5
    { n: 587.33, t: 19.5,d: 0.5 },  // D5
    { n: 523.25, t: 20,  d: 1.5 },  // C5
    { n: 493.88, t: 21.5,d: 0.5 },  // B4
    { n: 440.00, t: 22,  d: 2.0 },  // A4

    // Phrase 4: Gentle resolution
    { n: 392.00, t: 24,  d: 1.0 },  // G4
    { n: 440.00, t: 25,  d: 0.5 },  // A4
    { n: 392.00, t: 25.5,d: 0.5 },  // G4
    { n: 349.23, t: 26,  d: 1.0 },  // F4
    { n: 329.63, t: 27,  d: 0.5 },  // E4
    { n: 293.66, t: 27.5,d: 0.5 },  // D4
    { n: 261.63, t: 28,  d: 3.0 },  // C4 (long resolve)
  ];

  // Bass & chord accompaniment (left hand)
  const chords = [
    // C major
    { notes: [130.81, 196.00, 261.63], t: 0, d: 3.5 },
    // Am
    { notes: [110.00, 164.81, 220.00], t: 4, d: 3.5 },
    // F major
    { notes: [87.31, 130.81, 174.61], t: 8, d: 3.5 },
    // G major
    { notes: [98.00, 146.83, 196.00], t: 12, d: 3.5 },
    // Am
    { notes: [110.00, 164.81, 220.00], t: 16, d: 3.5 },
    // F major
    { notes: [87.31, 130.81, 174.61], t: 20, d: 3.5 },
    // G major
    { notes: [98.00, 146.83, 196.00], t: 24, d: 3.5 },
    // C major (resolve)
    { notes: [130.81, 196.00, 261.63], t: 28, d: 3.5 },
  ];

  // Schedule melody notes
  melody.forEach((note) => {
    const start = now + note.t * tempo;
    const dur = note.d * tempo;
    // Main melody (sine - soft piano)
    playTone(note.n, start, dur, "sine", 0.12);
    // Octave shimmer (very quiet)
    playTone(note.n * 2, start, dur, "sine", 0.015);
    // Triangle undertone for warmth
    playTone(note.n, start, dur, "triangle", 0.04);
  });

  // Schedule chords
  chords.forEach((chord) => {
    const start = now + chord.t * tempo;
    const dur = chord.d * tempo;
    playChord(chord.notes, start, dur, 0.045);
  });

  // Total duration of one loop
  const loopDuration = 31 * tempo * 1000;

  // Schedule next loop
  melodyTimer = setTimeout(() => {
    if (isPlaying) playRomanticMelody();
  }, loopDuration);
}

function toggleMusic() {
  if (!audioCtx) return;

  if (isPlaying) {
    isPlaying = false;
    if (melodyTimer) clearTimeout(melodyTimer);
    masterGain.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
    musicIndicator.classList.add("paused");
    musicIndicator.querySelector("span").textContent = "♪ Paused";
  } else {
    isPlaying = true;
    masterGain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.3);
    playRomanticMelody();
    musicIndicator.classList.remove("paused");
    musicIndicator.querySelector("span").textContent = "♪ Playing";
  }
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  createBgParticles();
  createFloatingEmojis();
  setupCanvas();
});

// ===== BACKGROUND PARTICLES =====
function createBgParticles() {
  const container = document.getElementById("bgParticles");
  const colors = [
    "rgba(255, 107, 157, 0.4)",
    "rgba(124, 58, 237, 0.35)",
    "rgba(96, 165, 250, 0.3)",
    "rgba(244, 114, 182, 0.35)",
    "rgba(167, 139, 250, 0.3)",
  ];

  for (let i = 0; i < 40; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      box-shadow: 0 0 ${size * 3}px ${color};
    `;

    container.appendChild(particle);
  }
}

// ===== FLOATING EMOJIS =====
function createFloatingEmojis() {
  const container = document.getElementById("floatingEmojis");
  const emojis = ["💖", "💕", "✨", "🌸", "💗", "🦋", "💜", "🤍", "💫", "🌙"];

  for (let i = 0; i < 12; i++) {
    const emoji = document.createElement("div");
    emoji.className = "floating-emoji";
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 20;
    const size = Math.random() * 1 + 1;

    emoji.style.cssText = `
      left: ${left}%;
      bottom: -5%;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    container.appendChild(emoji);
  }
}

// ===== HEARTS CANVAS =====
let canvas, ctx;
let hearts = [];
let animatingHearts = false;

function setupCanvas() {
  canvas = document.getElementById("heartsCanvas");
  ctx = canvas.getContext("2d");
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function drawHeart(x, y, size, color, alpha, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.4);
  ctx.bezierCurveTo(-size * 0.5, -size, -size, -size * 0.4, 0, size * 0.6);
  ctx.moveTo(0, -size * 0.4);
  ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.4, 0, size * 0.6);
  ctx.fill();
  ctx.restore();
}

function spawnCelebrationHearts() {
  const colors = [
    "#ff6b9d", "#ff8ec4", "#f472b6", "#fb7185",
    "#a78bfa", "#7c3aed", "#60a5fa", "#fbbf24",
    "#f9a8d4", "#e879f9",
  ];

  for (let i = 0; i < 80; i++) {
    hearts.push({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 100,
      size: Math.random() * 18 + 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: -(Math.random() * 4 + 2),
      speedX: (Math.random() - 0.5) * 3,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.08,
      alpha: 1,
      decay: Math.random() * 0.005 + 0.002,
      wobble: Math.random() * 0.05,
      wobbleOffset: Math.random() * Math.PI * 2,
    });
  }

  if (!animatingHearts) {
    animatingHearts = true;
    animateHearts();
  }
}

function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts = hearts.filter((h) => h.alpha > 0);

  hearts.forEach((h) => {
    h.y += h.speedY;
    h.x += h.speedX + Math.sin(h.wobbleOffset) * h.wobble;
    h.wobbleOffset += 0.05;
    h.rotation += h.rotationSpeed;
    h.alpha -= h.decay;
    h.speedY *= 0.995;
    drawHeart(h.x, h.y, h.size, h.color, Math.max(0, h.alpha), h.rotation);
  });

  if (hearts.length > 0) {
    requestAnimationFrame(animateHearts);
  } else {
    animatingHearts = false;
  }
}

// ===== MINI HEART BURST ON CLICK =====
function createMiniHeartBurst(x, y) {
  const burstEmojis = ["💖", "💗", "💕", "❤️", "💓", "✨"];
  for (let i = 0; i < 8; i++) {
    const heart = document.createElement("div");
    heart.textContent = burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
    heart.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      font-size: ${Math.random() * 1 + 0.8}rem;
      pointer-events: none;
      z-index: 100;
      transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      opacity: 1;
    `;
    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      const angle = (Math.PI * 2 * i) / 8;
      const distance = Math.random() * 80 + 40;
      heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance - 30}px) scale(0)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 900);
  }
}

// ===== HANDLE YES =====
function handleYes() {
  startMusic();

  const btnYes = document.getElementById("btnYes");
  const rect = btnYes.getBoundingClientRect();
  createMiniHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);

  // Screen flash
  const flash = document.createElement("div");
  flash.className = "screen-flash";
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 1500);

  // Transition
  setTimeout(() => {
    const requestContent = document.getElementById("requestContent");
    const successContent = document.getElementById("successContent");

    requestContent.style.transition = "all 0.5s ease";
    requestContent.style.opacity = "0";
    requestContent.style.transform = "scale(0.9) translateY(-20px)";

    setTimeout(() => {
      requestContent.classList.add("hidden");
      successContent.classList.remove("hidden");

      // Spawn celebration hearts
      spawnCelebrationHearts();
      setTimeout(() => spawnCelebrationHearts(), 500);
      setTimeout(() => spawnCelebrationHearts(), 1200);

      // Falling hearts emoji rain
      createHeartRain();
    }, 500);
  }, 300);
}

// ===== HEART RAIN =====
function createHeartRain() {
  const container = document.getElementById("heartRain");
  const heartEmojis = ["❤️", "💖", "💗", "💕", "💓", "💞", "💝", "🤍", "💜", "🩷"];

  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "falling-heart";
      heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
      heart.style.left = Math.random() * 100 + "%";
      heart.style.fontSize = Math.random() * 1.5 + 0.8 + "rem";
      heart.style.animationDuration = Math.random() * 3 + 3 + "s";
      heart.style.animationDelay = "0s";
      container.appendChild(heart);
      setTimeout(() => heart.remove(), 6000);
    }, i * 100);
  }

  // Repeat heart rain
  setTimeout(() => {
    for (let i = 0; i < 25; i++) {
      setTimeout(() => {
        const heart = document.createElement("div");
        heart.className = "falling-heart";
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = Math.random() * 1.5 + 0.8 + "rem";
        heart.style.animationDuration = Math.random() * 3 + 3 + "s";
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
      }, i * 150);
    }
  }, 3000);
}

// ===== HANDLE NO =====
function handleNo() {
  startMusic();

  const btnNo = document.getElementById("btnNo");
  const btnYes = document.getElementById("btnYes");
  const counter = document.getElementById("noCounter");

  noClickCount++;

  // Shake animation
  btnNo.classList.remove("shake");
  void btnNo.offsetWidth; // reflow
  btnNo.classList.add("shake");

  // Mini broken-heart burst
  const rect = btnNo.getBoundingClientRect();
  const sadEmojis = ["💔", "😢", "😭", "🥺", "😿"];
  for (let i = 0; i < 5; i++) {
    const emoji = document.createElement("div");
    emoji.textContent = sadEmojis[Math.floor(Math.random() * sadEmojis.length)];
    emoji.style.cssText = `
      position: fixed;
      left: ${rect.left + rect.width / 2}px;
      top: ${rect.top + rect.height / 2}px;
      font-size: 1rem;
      pointer-events: none;
      z-index: 100;
      transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
      opacity: 1;
    `;
    document.body.appendChild(emoji);

    requestAnimationFrame(() => {
      const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      const distance = Math.random() * 60 + 30;
      emoji.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`;
      emoji.style.opacity = "0";
    });

    setTimeout(() => emoji.remove(), 800);
  }

  if (noClickCount <= noResponses.length) {
    // Update No button text
    btnNo.textContent = noResponses[noClickCount - 1];

    // Grow Yes button, shrink No button
    for (let i = 1; i <= 14; i++) {
      btnYes.classList.remove(`size-${i}`);
      btnNo.classList.remove(`shrink-${i}`);
    }

    const sizeStep = Math.min(noClickCount, 14);
    btnYes.classList.add(`size-${sizeStep}`);
    btnNo.classList.add(`shrink-${sizeStep}`);

    // Update counter
    counter.textContent = `Tumne ${noClickCount} baar mana kiya 😤`;
    counter.style.color = `rgba(255, 107, 157, ${0.4 + noClickCount * 0.04})`;

    // If it's the last response, convert No button to Yes
    if (noClickCount >= noResponses.length) {
      setTimeout(() => {
        btnNo.classList.add("converted");
        btnNo.textContent = "Yes ❤️";
        btnNo.onclick = handleYes;

        const r = btnNo.getBoundingClientRect();
        createMiniHeartBurst(r.left + r.width / 2, r.top + r.height / 2);

        counter.textContent = "Ab to dono buttons Yes hain 😏💖";
        counter.style.color = "rgba(255, 107, 157, 0.8)";
      }, 600);
    }
  }
}
