/* ═══════════════════════════════════════════
   HAPPY BIRTHDAY RAGHAV — interactions
   ═══════════════════════════════════════════ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const rand = (min, max) => Math.random() * (max - min) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* ── floating background stickers ─────────── */
(function buildStickers() {
  const layer = $(".stickers");
  const emojis = ["🎀", "✨", "🌸", "⭐", "🎈", "💗", "🧸", "🌷", "🫧", "🍰", "💫", "🎁", "🍓", "🌈"];
  const total = window.innerWidth < 640 ? 9 : 15;
  for (let i = 0; i < total; i++) {
    const s = document.createElement("span");
    s.className = "sticker";
    s.textContent = pick(emojis);
    s.style.left = rand(2, 96) + "%";
    s.style.top = rand(2, 94) + "%";
    s.style.setProperty("--s", rand(16, 34).toFixed(0) + "px");
    s.style.setProperty("--d", rand(9, 18).toFixed(1) + "s");
    s.style.animationDelay = (-rand(0, 8)).toFixed(1) + "s";
    layer.appendChild(s);
  }
})();

/* ── slide navigation ─────────────────────── */
let currentSlide = 1;
let photoTimers = [];

function showSlide(n) {
  currentSlide = n;
  $$(".slide").forEach((s) => s.classList.remove("active"));
  const slide = $("#slide-" + n);
  slide.classList.add("active");
  slide.scrollTop = 0;

  $("#letterView").classList.remove("open");

  if (n === 2) startPolaroids();
  if (n === 4) resetQuizIfNeeded();
  if (n === 5) {
    $(".letters-next").classList.add("show");
  }
  if (n === 6) animateHandLetter();
  if (n === 7) startFinale();
  if (n !== 7) stopFinaleFx();
}

$$("[data-next]").forEach((btn) => {
  btn.addEventListener("click", () => showSlide(Number(btn.dataset.next)));
});

/* ══════════ SLIDE 1 — intro timeline ══════════ */
let introTimers = [];

function clearIntroTimers() {
  introTimers.forEach(clearTimeout);
  introTimers = [];
}

function runIntro() {
  clearIntroTimers();
  const lines = $$(".intro-line");
  lines.forEach((l) => l.classList.remove("show"));
  $("#introLines").classList.remove("gone");
  $("#loader").classList.remove("show");
  $("#introFinal").classList.remove("show");
  $("#skipIntro").style.display = "";
  $("#loaderFill").style.width = "0%";
  $("#loaderMsg").textContent = "Loading happiness…";

  [350, 1450, 2550, 3650].forEach((t, i) => {
    introTimers.push(setTimeout(() => lines[i].classList.add("show"), t));
  });

  introTimers.push(
    setTimeout(() => {
      $("#introLines").classList.add("gone");
      $("#loader").classList.add("show");
      runLoading();
    }, 5000)
  );
}

function runLoading() {
  const msgs = [
    "Loading happiness…",
    "Adding extra love…",
    "Collecting smiles…",
    "Preparing something special…",
    "Almost there…",
  ];
  let i = 0;
  const step = () => {
    if (i >= msgs.length) {
      finishIntro();
      return;
    }
    $("#loaderMsg").textContent = msgs[i];
    $("#loaderFill").style.width = Math.round(((i + 1) / msgs.length) * 100) + "%";
    i++;
    introTimers.push(setTimeout(step, 1050));
  };
  step();
}

function finishIntro() {
  clearIntroTimers();
  $("#introLines").classList.add("gone");
  $("#loader").classList.remove("show");
  $("#introFinal").classList.add("show");
  $("#skipIntro").style.display = "none";
  $("#loaderFill").style.width = "100%";
}

$("#skipIntro").addEventListener("click", finishIntro);
$("#unwrapBtn").addEventListener("click", () => showSlide(2));

/* ══════════ SLIDE 2 — polaroids one by one ══════════ */
function startPolaroids() {
  photoTimers.forEach(clearTimeout);
  photoTimers = [];
  const photos = $$(".polaroid");
  const close = $("#memoriesClose");
  photos.forEach((p) => p.classList.remove("shown"));
  close.classList.remove("show");

  photos.forEach((p, i) => {
    photoTimers.push(
      setTimeout(() => {
        p.classList.add("shown");
        if (i === photos.length - 1) {
          photoTimers.push(setTimeout(() => close.classList.add("show"), 650));
        }
      }, 380 + i * 520)
    );
  });
}

/* ══════════ SLIDE 3 — 50 reasons ══════════ */
const reasons = [
  "Because you’re genuinely one of a kind.",
  "Because you know how to make people smile.",
  "Because your presence makes things better.",
  "Because you’re someone I can be completely random with.",
  "Because you have a personality that’s hard to forget.",
  "Because you make even the most boring conversations interesting.",
  "Because you’re effortlessly funny.",
  "Because you have your own special way of making people feel comfortable.",
  "Because you’re someone worth keeping in life.",
  "Because you can turn a normal day into a memorable one.",
  "Because your stupid jokes deserve appreciation too. 😭",
  "Because you never fail to bring some chaos.",
  "Because you’re a combination of annoying and adorable.",
  "Because you have a good heart.",
  "Because you’re someone I can genuinely appreciate.",
  "Because you make random conversations worth remembering.",
  "Because you’re different in the best possible way.",
  "Because you have a way of making people laugh without even trying.",
  "Because you’re worth all the appreciation you receive.",
  "Because you’re someone I can count on.",
  "Because your existence makes certain moments brighter.",
  "Because you’re not boring, even when you try to be.",
  "Because you have your own little charm.",
  "Because you’re capable of making people feel special.",
  "Because you make friendship fun.",
  "Because you’re someone who deserves genuine happiness.",
  "Because your presence is appreciated more than you realise.",
  "Because you can be silly without caring about being judged.",
  "Because you bring your own kind of energy.",
  "Because you make memories without even planning them.",
  "Because you’re someone I wouldn’t want to lose touch with.",
  "Because you deserve people who genuinely value you.",
  "Because you have a lot of potential.",
  "Because you deserve every little success coming your way.",
  "Because you make people feel included.",
  "Because you’re a whole entertainment package.",
  "Because you can make the smallest things memorable.",
  "Because you deserve to be celebrated, not just on your birthday.",
  "Because you’re someone whose happiness genuinely matters.",
  "Because you have qualities that make you irreplaceable.",
  "Because you’re a good friend in your own way.",
  "Because you make random days special.",
  "Because you deserve endless reasons to smile.",
  "Because you have a lot of good things waiting for you.",
  "Because you’re someone people can create beautiful memories with.",
  "Because you deserve all the love and appreciation in the world.",
  "Because life is a little more interesting with you around.",
  "Because you’re YOU, and that’s already a reason.",
  "Because I’m genuinely glad our paths crossed.",
  "And finally, because you deserve to know that you’re special. Always.",
];

const flippedReasons = new Set();
const reasonGrid = $("#reasonGrid");

reasons.forEach((text, i) => {
  const card = document.createElement("div");
  card.className = "reason-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", "Reason " + (i + 1));
  card.innerHTML = `
    <div class="reason-inner">
      <div class="reason-face reason-front">
        <span class="reason-num">${String(i + 1).padStart(2, "0")}</span>
        <small>tap me</small>
      </div>
      <div class="reason-face reason-back">${text}</div>
    </div>`;
  card.addEventListener("click", () => flipReason(card, i));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flipReason(card, i);
    }
  });
  reasonGrid.appendChild(card);
});

function flipReason(card, i) {
  if (card.classList.contains("flipped")) return;
  card.classList.add("flipped");
  flippedReasons.add(i);
  const n = flippedReasons.size;
  $("#reasonCount").textContent = n + " / 50";

  if (n === 50) {
    $("#reasonHint").textContent = "all 50 unlocked 💗";
    const close = $("#reasonsClose");
    close.classList.add("show");
    setTimeout(() => close.scrollIntoView({ behavior: "smooth", block: "center" }), 500);
    burstEmoji(window.innerWidth / 2, window.innerHeight / 2, 24);
  }
}

/* ══════════ SLIDE 4 — the quiz ══════════ */
const quizData = [
  {
    q: "What is Tejaswini’s favourite colour?",
    options: ["Blue 💙", "Any other colour"],
    correct: [0],
  },
  {
    q: "What is Tejaswini’s favourite song?",
    options: ["Dooron dooron 🎵", "Any other song"],
    correct: [0],
  },
  {
    q: "Who is Tejaswini’s favourite famous personality?",
    options: ["Akanksha Chaudhary", "Anyone else"],
    correct: [0],
  },
  {
    q: "Who is Tejaswini’s favourite person?",
    options: ["Raghav Mehta", "Raghav Mehta"],
    correct: [0, 1],
  },
];

let quizIndex = 0;
let quizLocked = false;
let quizComplete = false;

const praise = ["Aww, correct! 💗", "You know me so well! ✨", "Perfect! 🎀", "Yesss, that’s it! 🌸"];

function resetQuizIfNeeded() {
  if (!quizComplete) renderQuiz();
}

function renderQuiz() {
  const item = quizData[quizIndex];
  $("#quizStep").textContent = "Question " + (quizIndex + 1) + " of 4";
  $("#quizHearts").textContent = "💗".repeat(quizIndex) + "🤍".repeat(4 - quizIndex);
  $("#quizProgress").style.width = (quizIndex / quizData.length) * 100 + "%";
  $("#quizQuestion").textContent = item.q;
  $("#quizFeedback").textContent = "";

  const wrap = $("#quizOptions");
  wrap.innerHTML = "";
  item.options.forEach((label, idx) => {
    const b = document.createElement("button");
    b.className = "quiz-option";
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", () => answerQuiz(idx, b));
    wrap.appendChild(b);
  });
}

function answerQuiz(idx, btn) {
  if (quizLocked) return;
  const item = quizData[quizIndex];

  if (item.correct.includes(idx)) {
    quizLocked = true;
    btn.classList.add("correct");
    $("#quizFeedback").textContent = pick(praise);

    const r = btn.getBoundingClientRect();
    burstEmoji(r.left + r.width / 2, r.top + r.height / 2, 14);

    setTimeout(() => {
      quizLocked = false;
      quizIndex++;
      if (quizIndex < quizData.length) {
        renderQuiz();
      } else {
        finishQuiz();
      }
    }, 950);
  } else {
    btn.classList.add("wrong");
    $("#quizFeedback").textContent = "Hehe, not that one… try again 💗";
    setTimeout(() => btn.classList.remove("wrong"), 650);
  }
}

function finishQuiz() {
  quizComplete = true;
  $("#quizProgress").style.width = "100%";
  $("#quizHearts").textContent = "💗💗💗💗";
  $("#quizCard").style.display = "none";
  $("#quizDone").classList.add("show");
  burstEmoji(window.innerWidth / 2, window.innerHeight / 2, 30);
}

/* ══════════ SLIDE 5 — envelopes ══════════ */
const envelopes = [
  {
    label: "Cheeku",
    emoji: "🐣",
    letter: [
      "This letter is still being written with lots of love…",
      "Come back soon, okay? 💌",
    ],
    sign: "— coming soon",
  },
  {
    label: "Rasmalai",
    emoji: "🍮",
    letter: [
      "This letter is still being written with lots of love…",
      "Come back soon, okay? 💌",
    ],
    sign: "— coming soon",
  },
  {
    label: "Bhuvan",
    emoji: "🌟",
    letter: [
      "This letter is still being written with lots of love…",
      "Come back soon, okay? 💌",
    ],
    sign: "— coming soon",
  },
  {
    label: "Aruhi",
    emoji: "🌷",
    letter: [
      "This letter is still being written with lots of love…",
      "Come back soon, okay? 💌",
    ],
    sign: "— coming soon",
  },
  {
    label: "Aaradhya",
    emoji: "💗",
    letter: [
      "Happiest Birthdayyy Pita Shreeee!! 💗🌷",
      "I genuinely hope life always gives you reasons to smile and that you achieve everything you’ve ever wished for. May God always keep you happy, healthy and surrounded by people who genuinely care about you. I know we mostly spend our time joking around, pulling each other’s legs and doing bakwaas, but honestly, you are a really special person and I hope you never lose the kind of person you are.",
      "Thank you for being patient with all our drama and for always being so sweet. I hope even when life gets busy and things change, you always keep that smile and never forget how much you mean to the people around you. You deserve all the happiness in the world, and I genuinely wish that this year turns out to be one of your best years.",
      "And haan, Pita Shree, Putrii ki taraf se ek hi dua hai ki aap hamesha khush rahein, saari wishes puri ho jaayein and obviously Putrii ko kabhi bhoolna mat 😭😂.",
      "Mata Shree always loves uu!! 💗🫶🏻",
    ],
    sign: "— Aaradhya",
  },
];

const envelopeGrid = $("#envelopeGrid");
let envelopeTimers = [];

envelopes.forEach((env, i) => {
  const card = document.createElement("button");
  card.className = "envelope-card";
  card.type = "button";
  card.setAttribute("aria-label", "Letter from " + env.label);
  card.innerHTML = `
    <div class="envelope-body">
      <div class="envelope-flap"></div>
      <div class="envelope-seal">💗</div>
      <span class="envelope-emoji">${env.emoji}</span>
      <span class="envelope-name">Letter from ${env.label}</span>
    </div>`;
  card.addEventListener("click", () => {
    const alreadyOpen = card.classList.contains("opening");
    card.classList.add("opening");
    playPop();
    const t = setTimeout(() => openLetter(i), alreadyOpen ? 0 : 380);
    envelopeTimers.push(t);
  });
  envelopeGrid.appendChild(card);
});

function openLetter(i) {
  const env = envelopes[i];
  $("#letterFrom").textContent = "Letter from " + env.label;
  const body = $("#letterBody");
  body.innerHTML = "";
  env.letter.forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para;
    body.appendChild(p);
  });
  const sign = document.createElement("p");
  sign.className = "letter-sign";
  sign.textContent = env.sign;
  body.appendChild(sign);
  $("#letterView").classList.add("open");
  $(".letter-paper").scrollTop = 0;
  burstEmoji(window.innerWidth / 2, window.innerHeight / 2, 12);
}

$("#letterBack").addEventListener("click", () => {
  $("#letterView").classList.remove("open");
});

$("#letterView").addEventListener("click", (e) => {
  if (e.target.id === "letterView") $("#letterView").classList.remove("open");
});

/* ══════════ SLIDE 6 — handwritten letter ══════════ */
function animateHandLetter() {
  const letter = $("#tejLetter");
  letter.classList.remove("shown");
  void letter.offsetWidth;
  letter.classList.add("shown");
}

/* ══════════ SLIDE 7 — finale ══════════ */
let finaleTimers = [];

function startFinale() {
  stopFinaleFx();
  spawnStars();
  spawnBalloons();
  playBirthdaySong();

  finaleTimers.push(setTimeout(() => confettiRain(2600), 150));
  finaleTimers.push(setTimeout(() => firework(W * 0.2, H * 0.32), 500));
  finaleTimers.push(setTimeout(() => firework(W * 0.8, H * 0.28), 900));
  finaleTimers.push(setTimeout(() => firework(W * 0.5, H * 0.22), 1500));
  finaleTimers.push(setTimeout(() => firework(W * 0.32, H * 0.4), 2100));
  finaleTimers.push(setTimeout(() => firework(W * 0.72, H * 0.38), 2600));
  finaleTimers.push(setTimeout(() => firework(W * 0.5, H * 0.3), 3200));
}

function stopFinaleFx() {
  finaleTimers.forEach(clearTimeout);
  finaleTimers = [];
  stopSound();
  $("#balloons").innerHTML = "";
  $("#stars").innerHTML = "";
  clearParticles();
}

$("#cakeWrap").addEventListener("click", () => {
  const wrap = $("#cakeWrap");
  if (wrap.classList.contains("blown")) return;
  wrap.classList.add("blown");
  $("#cakeHint").textContent = "wish made ✨ now blow out the love…";
  burstEmoji(window.innerWidth / 2, window.innerHeight * 0.55, 16);
  playPop();
});

$("#oneLastThing").addEventListener("click", () => showSlide(8));

/* ══════════ SLIDE 8 + 9 — Arsh ══════════ */
$("#revealBtn").addEventListener("click", () => {
  showSlide(9);
  burstEmoji(window.innerWidth / 2, window.innerHeight / 2, 26);
});

const noteCard = $("#noteCard");
function openNote() {
  noteCard.classList.add("open");
  playPop();
}
noteCard.addEventListener("click", openNote);
noteCard.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openNote();
  }
});

/* ══════════ replay ══════════ */
function replay() {
  clearIntroTimers();
  photoTimers.forEach(clearTimeout);
  photoTimers = [];
  stopFinaleFx();

  $("#memoriesClose").classList.remove("show");
  $$(".polaroid").forEach((p) => p.classList.remove("shown"));

  $$(".reason-card").forEach((c) => c.classList.remove("flipped"));
  flippedReasons.clear();
  $("#reasonHint").innerHTML = 'tap every card 💗 <span id="reasonCount">0 / 50</span>';
  $("#reasonsClose").classList.remove("show");

  quizIndex = 0;
  quizLocked = false;
  quizComplete = false;
  $("#quizCard").style.display = "";
  $("#quizDone").classList.remove("show");
  $("#quizProgress").style.width = "0%";
  renderQuiz();

  $("#letterView").classList.remove("open");
  envelopeTimers.forEach(clearTimeout);
  envelopeTimers = [];
  $$(".envelope-card").forEach((c) => c.classList.remove("opening"));
  $(".letters-next").classList.remove("show");

  $("#tejLetter").classList.remove("shown");

  $("#cakeWrap").classList.remove("blown");
  $("#cakeHint").textContent = "tap the cake & make a wish ✨";

  noteCard.classList.remove("open");

  showSlide(1);
  runIntro();
}

$("#replayBtn").addEventListener("click", replay);
$("#replayBtn2").addEventListener("click", replay);

/* ══════════ canvas FX ══════════ */
const canvas = $("#fx");
const ctx = canvas.getContext("2d");
let W = 0;
let H = 0;

function sizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.floor(W * dpr);
  canvas.height = Math.floor(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
sizeCanvas();
window.addEventListener("resize", sizeCanvas);

const PARTY_COLORS = ["#ff8fb6", "#b9a4ff", "#9ee6cf", "#ffe39a", "#a8d8ff", "#ffb3d2", "#ffd0e2", "#ff9dc0"];
const EMOJIS = ["💗", "✨", "🎀", "🌸", "⭐", "🎉", "💖", "🫧"];

let particles = [];
let fxRunning = false;
let fxEnabled = false;
let lastFrame = 0;

function startFxLoop() {
  if (fxRunning) return;
  fxRunning = true;
  lastFrame = performance.now();
  requestAnimationFrame(tick);
}

function tick(now) {
  const dt = Math.min((now - lastFrame) / 16.667, 3);
  lastFrame = now;
  ctx.clearRect(0, 0, W, H);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    p.life -= dt;

    const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));

    if (p.kind === "emoji") {
      ctx.globalAlpha = alpha;
      ctx.font = p.size + "px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.char, p.x, p.y);
      ctx.globalAlpha = 1;
    } else if (p.kind === "spark") {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    if (p.life <= 0 || p.y > H + 80) particles.splice(i, 1);
  }

  if (particles.length) {
    requestAnimationFrame(tick);
  } else {
    fxRunning = false;
    ctx.clearRect(0, 0, W, H);
  }
}

function addParticle(p) {
  particles.push(p);
  startFxLoop();
}

function burstEmoji(x, y, count) {
  for (let i = 0; i < count; i++) {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(2.5, 7);
    addParticle({
      kind: "emoji",
      char: pick(EMOJIS),
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      gravity: 0.16,
      size: rand(16, 30),
      rot: 0,
      vr: 0,
      life: rand(50, 80),
      maxLife: 80,
    });
  }
}

function confettiRain(duration) {
  fxEnabled = true;
  const end = performance.now() + duration;
  const spawn = () => {
    if (!fxEnabled || performance.now() > end) return;
    for (let i = 0; i < 7; i++) {
      addParticle({
        kind: "confetti",
        x: rand(0, W),
        y: rand(-60, -10),
        vx: rand(-1.4, 1.4),
        vy: rand(1.6, 3.6),
        gravity: 0.035,
        size: rand(7, 13),
        color: pick(PARTY_COLORS),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.16, 0.16),
        round: Math.random() < 0.3,
        life: rand(120, 220),
        maxLife: 220,
      });
    }
    requestAnimationFrame(spawn);
  };
  spawn();
}

function firework(x, y) {
  const hue = pick(PARTY_COLORS);
  const second = pick(PARTY_COLORS);
  for (let i = 0; i < 52; i++) {
    const angle = (Math.PI * 2 * i) / 52 + rand(-0.05, 0.05);
    const speed = rand(2, 6.5);
    addParticle({
      kind: "spark",
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.05,
      size: rand(1.6, 3.4),
      color: i % 2 ? hue : second,
      rot: 0,
      vr: 0,
      life: rand(45, 80),
      maxLife: 80,
    });
  }
  addParticle({
    kind: "spark",
    x,
    y,
    vx: 0,
    vy: 0,
    gravity: 0,
    size: 16,
    color: "#fff6c9",
    rot: 0,
    vr: 0,
    life: 12,
    maxLife: 12,
  });
}

function clearParticles() {
  fxEnabled = false;
  particles = [];
  ctx.clearRect(0, 0, W, H);
}

/* ══════════ stars + balloons ══════════ */
function spawnStars() {
  const box = $("#stars");
  box.innerHTML = "";
  const glyphs = ["✨", "⭐", "💫", "🌟"];
  const count = window.innerWidth < 640 ? 16 : 28;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.textContent = pick(glyphs);
    s.style.left = rand(1, 97) + "%";
    s.style.top = rand(2, 96) + "%";
    s.style.setProperty("--s", rand(10, 24).toFixed(0) + "px");
    s.style.setProperty("--d", rand(1.6, 3.6).toFixed(1) + "s");
    s.style.animationDelay = (-rand(0, 3)).toFixed(1) + "s";
    box.appendChild(s);
  }
}

function spawnBalloons() {
  const box = $("#balloons");
  box.innerHTML = "";
  const colors = ["#ffb3d2", "#b9a4ff", "#9ee6cf", "#ffe39a", "#a8d8ff", "#ff9dc0", "#ffd0e2"];
  const count = window.innerWidth < 640 ? 8 : 14;
  for (let i = 0; i < count; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.left = rand(2, 92) + "%";
    b.style.setProperty("--c", pick(colors));
    b.style.setProperty("--dur", rand(7, 13).toFixed(1) + "s");
    b.style.animationDelay = (-rand(0, 5)).toFixed(1) + "s";
    box.appendChild(b);
  }
}

/* ══════════ sound (Web Audio, no files) ══════════ */
let audioCtx = null;
let soundOn = true;
let activeOscillators = [];

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, type, vol) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type || "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(vol || 0.09, start + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
  activeOscillators.push(osc);
  osc.onended = () => {
    activeOscillators = activeOscillators.filter((o) => o !== osc);
  };
}

function playBirthdaySong() {
  if (!soundOn) return;
  if (!ensureAudio()) return;
  stopSound();

  const melody = [
    [392, 0.32], [392, 0.32], [440, 0.32], [392, 0.32], [523, 0.32], [494, 0.66],
    [392, 0.32], [392, 0.32], [440, 0.32], [392, 0.32], [587, 0.32], [523, 0.66],
    [392, 0.32], [392, 0.32], [784, 0.32], [659, 0.32], [523, 0.32], [494, 0.32], [440, 0.66],
    [698, 0.32], [698, 0.32], [659, 0.32], [523, 0.32], [587, 0.32], [523, 0.9],
  ];

  const t0 = audioCtx.currentTime + 0.15;
  let t = t0;
  melody.forEach(([freq, dur]) => {
    tone(freq, t, dur * 0.95, "triangle", 0.085);
    t += dur;
  });

  const chords = [
    [262, 330, 392],
    [294, 349, 440],
    [247, 311, 392],
    [262, 330, 392],
  ];
  chords.forEach((chord, i) => {
    chord.forEach((f) => tone(f, t0 + i * 2.4, 2.1, "sine", 0.022));
  });
}

function playPop() {
  if (!soundOn) return;
  if (!ensureAudio()) return;
  const t = audioCtx.currentTime + 0.01;
  tone(880, t, 0.09, "sine", 0.06);
  tone(1320, t + 0.06, 0.12, "sine", 0.04);
}

function stopSound() {
  activeOscillators.forEach((osc) => {
    try {
      osc.stop();
    } catch (e) {}
  });
  activeOscillators = [];
}

$("#soundToggle").addEventListener("click", () => {
  soundOn = !soundOn;
  const btn = $("#soundToggle");
  btn.textContent = soundOn ? "🔊" : "🔇";
  btn.classList.toggle("muted", !soundOn);
  if (!soundOn) {
    stopSound();
  } else if (currentSlide === 7) {
    playBirthdaySong();
  }
});

/* ══════════ boot ══════════ */
showSlide(1);
runIntro();
