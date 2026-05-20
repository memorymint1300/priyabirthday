(function(){
  "use strict";

  /* ── 🌟 DYNAMIC SOUNDTRACK CONFIG ── */
  const playlist = [
    {
      title: "Tum Hi Ho (Violin Cover)",
      artist: "Arijit Singh (Ambient)",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Fallback high-quality stream
    },
    {
      title: "Happy Birthday (Music Box)",
      artist: "Sweet Instrumental",
      url: "https://cdn.pixabay.com/audio/2022/10/16/audio_4ff3bc0e60.mp3"
    },
    {
      title: "Warm Ambient Soft Piano",
      artist: "Cinematic Soothing",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
      title: "La Vie En Rose",
      artist: "Acoustic Guitar",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    }
  ];

  let currentTrackIdx = 0;
  const audio = new Audio();
  audio.loop = true;
  audio.volume = 0.6;

  /* ── 🌟 PORTRAIT & IMAGES LIST ── */
  // We have cropped 15 beautiful images of Priya! Let's arrange them for Polaroids and Timeline.
  const polaroidsData = [
    { img: "images/priya_portrait.jpg", caption: "Our absolute favorite shot", date: "May 20, 2025", msg: "You have a light that quietly rearranges the world around you." },
    { img: "images/priya_c2_1.jpg", caption: "Bougainvillea & Bloom", date: "Spring Memories", msg: "Like the rarest flower, you bloom brighter than any room." },
    { img: "images/priya_c2_2.jpg", caption: "Sunset on the Shore", date: "Beach Escapades", msg: "Endless ocean waves and a smile that outshines the sun." },
    { img: "images/priya_c2_3.jpg", caption: "Steps of Elegance", date: "Royal Outing", msg: "Grace in every movement, carrying sunshine wherever you walk." },
    { img: "images/priya_c2_4.jpg", caption: "Coffee Shop Warmth", date: "Soothing Coffee", msg: "Warm cups, quiet laughter, and the sweetest company imaginable." },
    { img: "images/priya_c2_5.jpg", caption: "Jaipur Palace Nights", date: "Heritage Tour", msg: "The history of the world fades next to your timeless elegance." },
    { img: "images/priya_c2_6.jpg", caption: "Terrace Sunset Glow", date: "Quiet Evenings", msg: "Chasing golden hours, dreaming of a beautiful future ahead." },
    { img: "images/priya_c2_7.jpg", caption: "Plum Dress Sparkle", date: "Starlight Lakeside", msg: "Underneath the starry sky, your eyes hold a universe of magic." }
  ];

  const timelineData = [
    { year: "The Beginning", title: "A spark of light arrives", desc: "A tiny soul enters the world and immediately steals every single heart around.", img: "images/priya_c1_1.jpg" },
    { year: "The Adventures", title: "Discovering the big world", desc: "Conquering fears, forging friendships for life, and learning the beauty of the journey.", img: "images/priya_c1_3.jpg" },
    { year: "The Becoming", title: "Growing into pure elegance", desc: "Gently and beautifully growing into a person who makes everything better just by existing.", img: "images/priya_c1_5.jpg" },
    { year: "Today & Always", title: "Loved. Cherished. Irreplaceable.", desc: "The masterpiece is you. Celebrated, endlessly loved, and only just getting started.", img: "images/priya_portrait.jpg" }
  ];

  const letterChapters = {
    spark: "Dear Priya,\n\nI've been trying to find the perfect words for a long time. The truth is, there aren't enough.\n\nYou have this rare and extraordinary gift of making people feel truly seen. Not just noticed, but completely and fully seen — like they matter. Like they are enough. Your kindness is a quiet force that changes everything.",
    adventures: "From golden beaches to winding palace walls, every single moment spent in your presence feels like a beautifully captured frame from a cinema.\n\nYou bring adventure to the quietest days and comfort to the wildest. Every laugh with you echoes, and every conversation leaves me fuller. You are the adventure I never want to end.",
    future: "As you step into this beautiful new chapter of your life, I wish you endless courage to chase the dreams you've been politely postponing.\n\nMay you dare wildly, love deeply, and always remember how irreplaceably precious you are. The world is infinitely brighter because you're in it. I am better because I know you.\n\nHappy Birthday, Priya. ✨"
  };

  const complimentSecrets = [
    "Your kindness is a quiet force that makes the world infinitely warmer.",
    "Priya, you bloom like the rarest flower in any room you walk into.",
    "Your laugh is a melody that stays with people long after you've left.",
    "You have a rare gift of making everyone feel truly valued and seen.",
    "The world is a much softer, more beautiful place with you in it."
  ];

  /* ── 🌟 BOOTSTRAP STUFF ── */
  document.addEventListener("DOMContentLoaded", () => {
    initCursorTrail();
    initPetals();
    initCandlesOverlay();
    buildDynamicElements();
    initPolaroidStack();
    initScratchCard();
    initLetterTabs();
    initMusicPlayer();
    initScrollReveal();
    initBlossomShower();
  });

  /* ── 🌟 CUSTOM CURSOR TRAIL ── */
  function initCursorTrail() {
    const cur = document.createElement("div");
    cur.className = "custom-cursor";
    const ring = document.createElement("div");
    ring.className = "custom-cursor-ring";
    document.body.appendChild(cur);
    document.body.appendChild(ring);
    document.body.classList.add("cursor-enabled");

    let mx = 0, my = 0, rx = 0, ry = 0;
    let isMoving = false;
    let lastSparkleTime = 0;

    document.addEventListener("mousemove", e => {
      mx = e.clientX;
      my = e.clientY;
      isMoving = true;
      cur.style.opacity = 1;
      ring.style.opacity = 1;

      cur.style.left = mx + 'px';
      cur.style.top = my + 'px';

      // Spawn stardust sparkle elements
      const now = Date.now();
      if (now - lastSparkleTime > 60) {
        spawnSparkle(mx, my);
        lastSparkleTime = now;
      }
    });

    document.addEventListener("mouseleave", () => {
      cur.style.opacity = 0;
      ring.style.opacity = 0;
    });

    // Inertial ring rotation
    function animCursor() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(animCursor);
    }
    requestAnimationFrame(animCursor);

    // Dynamic hover effects
    const hovers = "a, button, input, select, .polaroid-card, .tab-btn, .candle-container, .scratch-canvas";
    document.body.addEventListener("mouseover", e => {
      if (e.target.closest(hovers)) {
        cur.style.width = '18px';
        cur.style.height = '18px';
        cur.style.background = 'transparent';
        cur.style.border = '2px solid var(--rose)';
        ring.style.width = '48px';
        ring.style.height = '48px';
        ring.style.borderColor = 'var(--gold)';
      }
    });
    document.body.addEventListener("mouseout", e => {
      if (e.target.closest(hovers)) {
        cur.style.width = '8px';
        cur.style.height = '8px';
        cur.style.background = 'var(--rose)';
        cur.style.border = 'none';
        ring.style.width = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = 'var(--rose)';
      }
    });
  }

  function spawnSparkle(x, y) {
    const s = document.createElement("div");
    s.className = "custom-cursor-sparkle";
    const symbols = ["✦", "✨", "♥", "💖", "🌸", "⭐", "💕"];
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.color = Math.random() > 0.5 ? 'var(--rose-light)' : 'var(--gold-light)';
    s.style.fontSize = (6 + Math.random() * 12) + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }

  /* ── 🌟 FALLING PETALS ── */
  function initPetals() {
    const container = document.getElementById("petals");
    const colors = ['#f2b8c3', '#fcd9e0', '#f0ddb8', '#fbeaed', '#e8c9d0', '#f7e4e8'];
    const maxPetals = 22;

    for (let i = 0; i < maxPetals; i++) {
      createPetal(container, colors, true);
    }

    // Keep spawning new ones slowly
    setInterval(() => {
      if (container.children.length < maxPetals) {
        createPetal(container, colors, false);
      }
    }, 3000);
  }

  function createPetal(container, colors, randomY) {
    const p = document.createElement("div");
    p.className = "petal-item";
    const size = 8 + Math.random() * 12;
    p.style.width = size + 'px';
    p.style.height = (size * 1.45) + 'px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.left = (Math.random() * 100) + '%';
    p.style.top = randomY ? (Math.random() * 100) + 'vh' : '-50px';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(p);

    p.addEventListener("animationend", () => p.remove());
  }

  /* ── 🌟 DYNAMICALLY BUILD HTML ELEMENTS ── */
  function buildDynamicElements() {
    // 1. Build Polaroid cards
    const polaroidStack = document.getElementById("polaroid-stack");
    if (polaroidStack) {
      polaroidStack.innerHTML = "";
      polaroidsData.forEach((p, idx) => {
        const card = document.createElement("div");
        card.className = "polaroid-card";
        card.dataset.index = idx;
        
        // Tilt cards progressively
        const rot = (idx % 2 === 0 ? 1 : -1) * (idx * 2 + 1);
        card.style.transform = `rotate(${rot}deg) translateZ(${-idx * 10}px) scale(${1 - idx * 0.03})`;
        card.style.zIndex = polaroidsData.length - idx;

        card.innerHTML = `
          <div class="polaroid-tape"></div>
          <div class="polaroid-card-inner">
            <div class="polaroid-front">
              <div class="polaroid-img-wrap">
                <img src="${p.img}" alt="${p.caption}">
              </div>
              <div class="polaroid-caption">${p.caption}</div>
              <button class="flip-btn-trigger" aria-label="Read message">
                <svg viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>
              </button>
            </div>
            <div class="polaroid-back">
              <div class="polaroid-back-text">“${p.msg}”</div>
              <div class="polaroid-back-date">${p.date}</div>
              <button class="flip-btn-trigger" aria-label="Go back">
                <svg viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>
              </button>
            </div>
          </div>
        `;
        polaroidStack.appendChild(card);
      });
    }

    // 2. Build Timeline
    const timelineContainer = document.getElementById("timeline-wrapper");
    if (timelineContainer) {
      timelineContainer.innerHTML = `
        <div class="timeline-tracker-line"></div>
      `;
      timelineData.forEach((t) => {
        const item = document.createElement("div");
        item.className = "timeline-node";
        item.innerHTML = `
          <div class="timeline-content-pane">
            <div class="timeline-year-label">${t.year}</div>
            <h3>${t.title}</h3>
            <p>${t.desc}</p>
          </div>
          <div class="timeline-bullet"></div>
          <div class="timeline-photo-pane">
            <div class="timeline-photo-polaroid">
              <img src="${t.img}" alt="${t.title}">
            </div>
          </div>
        `;
        timelineContainer.appendChild(item);
      });
    }
  }

  /* ── 🌟 🎂 CANDLE CEREMONY ── */
  function initCandlesOverlay() {
    const overlay = document.getElementById("candle-overlay");
    if (!overlay) return;

    const candles = overlay.querySelectorAll(".candle-container");
    let blownCount = 0;

    candles.forEach(c => {
      c.addEventListener("click", () => {
        if (c.classList.contains("blown")) return;

        c.classList.add("blown");
        blownCount++;

        const wishes = ["Joy ✨", "Peace ✦", "Dreams 🌸", "Laughter ♥", "Love 💖"];

        // Trigger puff of smoke
        const puff = document.createElement("div");
        puff.className = "smoke-puff";
        c.appendChild(puff);
        setTimeout(() => puff.remove(), 800);

        // Spawn glowing wish word
        const wish = document.createElement("div");
        wish.className = "floating-wish";
        wish.textContent = wishes[blownCount - 1] || "Joy ✨";
        c.appendChild(wish);
        setTimeout(() => wish.remove(), 2000);

        // When all candles are blown out
        if (blownCount === candles.length) {
          triggerBirthdayMoment();
        }
      });
    });
  }

  function triggerBirthdayMoment() {
    // 1. Play first song automatically
    audio.src = playlist[currentTrackIdx].url;
    audio.play().then(() => {
      // Toggle play buttons
      updatePlayerUI(true);
    }).catch(err => {
      console.log("Audio autoplay requires interaction fallback: ", err);
    });

    // 2. Explode confetti
    triggerConfettiExplosion();

    // 3. Fade out overlay to reveal site
    const overlay = document.getElementById("candle-overlay");
    setTimeout(() => {
      overlay.classList.add("fade-out");
      setTimeout(() => overlay.remove(), 1200);

      // Trigger landing animations
      revealHeroElements();
    }, 1500);
  }

  function revealHeroElements() {
    const els = document.querySelectorAll(".hero-left > *, .hero-right");
    els.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = 1;
        el.style.transform = "translateY(0)";
        el.style.transition = "all 1s cubic-bezier(0.25, 1, 0.5, 1)";
      }, i * 200);
    });
  }

  /* ── 🌟 POLAROID INTERACTIVE DRAG STACK ── */
  let activeCardIdx = 0;

  function initPolaroidStack() {
    const stack = document.getElementById("polaroid-stack");
    if (!stack) return;

    const cards = stack.querySelectorAll(".polaroid-card");
    
    // Bind click flip to triggers
    cards.forEach(card => {
      const flips = card.querySelectorAll(".flip-btn-trigger");
      flips.forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          card.classList.toggle("flipped");
        });
      });

      // Implement Drag & Toss Mechanics
      let startX = 0, startY = 0, moveX = 0, moveY = 0;
      let isDragging = false;

      card.addEventListener("mousedown", dragStart);
      card.addEventListener("touchstart", dragStart, { passive: true });

      function dragStart(e) {
        // Only drag the top card
        const idx = parseInt(card.dataset.index);
        if (idx !== activeCardIdx) return;
        if (card.classList.contains("flipped")) return; // Don't drag while flipped

        isDragging = true;
        card.style.transition = "none";
        
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        startX = clientX;
        startY = clientY;

        document.addEventListener("mousemove", dragMove);
        document.addEventListener("touchmove", dragMove, { passive: false });
        document.addEventListener("mouseup", dragEnd);
        document.addEventListener("touchend", dragEnd);
      }

      function dragMove(e) {
        if (!isDragging) return;
        if (e.cancelable) e.preventDefault();

        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        moveX = clientX - startX;
        moveY = clientY - startY;

        const rot = moveX * 0.08;
        card.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${rot}deg) scale(1.02)`;
      }

      function dragEnd() {
        if (!isDragging) return;
        isDragging = false;

        document.removeEventListener("mousemove", dragMove);
        document.removeEventListener("touchmove", dragMove);
        document.removeEventListener("mouseup", dragEnd);
        document.removeEventListener("touchend", dragEnd);

        // Toss out threshold
        const threshold = 110;
        if (Math.abs(moveX) > threshold || Math.abs(moveY) > threshold) {
          // Toss out
          const tossDirectionX = moveX > 0 ? 1 : -1;
          const tossDirectionY = moveY > 0 ? 1 : -1;
          
          card.style.transition = "all 0.5s cubic-bezier(0.25, 1, 0.5, 1)";
          card.style.transform = `translate(${tossDirectionX * 500}px, ${tossDirectionY * 300}px) rotate(${tossDirectionX * 45}deg) scale(0.85)`;
          card.style.opacity = 0;
          card.style.pointerEvents = "none";

          setTimeout(() => {
            // Put to the bottom of the stack
            stack.insertBefore(card, stack.firstChild);
            reorderStack();
          }, 500);
        } else {
          // Snap back
          card.style.transition = "transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
          card.style.transform = `rotate(0deg) scale(1)`;
        }
        moveX = 0; moveY = 0;
      }
    });

    // Next/Prev Controller buttons
    document.getElementById("btn-prev").addEventListener("click", () => {
      const topCard = stack.lastElementChild;
      if (topCard) {
        topCard.style.transition = "transform 0.4s ease, opacity 0.4s";
        topCard.style.transform = "translateX(-400px) rotate(-15deg)";
        topCard.style.opacity = 0;
        setTimeout(() => {
          stack.insertBefore(topCard, stack.firstChild);
          reorderStack();
        }, 400);
      }
    });

    document.getElementById("btn-next").addEventListener("click", () => {
      const topCard = stack.lastElementChild;
      if (topCard) {
        topCard.style.transition = "transform 0.4s ease, opacity 0.4s";
        topCard.style.transform = "translateX(400px) rotate(15deg)";
        topCard.style.opacity = 0;
        setTimeout(() => {
          stack.insertBefore(topCard, stack.firstChild);
          reorderStack();
        }, 400);
      }
    });

    reorderStack();
  }

  function reorderStack() {
    const stack = document.getElementById("polaroid-stack");
    const cards = stack.querySelectorAll(".polaroid-card");
    const len = cards.length;

    activeCardIdx = parseInt(cards[len - 1].dataset.index);

    cards.forEach((card, idx) => {
      const reverseIdx = len - 1 - idx; // Top card is reverseIdx = 0
      card.style.pointerEvents = reverseIdx === 0 ? "auto" : "none";
      card.style.opacity = 1;
      
      const rot = (idx % 2 === 0 ? 1 : -1) * (reverseIdx * 2.5);
      card.style.transition = "transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), z-index 0.6s";
      card.style.transform = `rotate(${rot}deg) translateZ(${-reverseIdx * 10}px) scale(${1 - reverseIdx * 0.035})`;
      card.style.zIndex = idx;
    });
  }

  /* ── 🌟 INTERACTIVE SCRATCH COMPLIMENT CARD ── */
  function initScratchCard() {
    const wrapper = document.querySelector(".scratch-card-wrapper");
    const canvas = document.getElementById("scratch-card-canvas");
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d");
    let isDrawing = false;
    let hasScrached = false;

    // Resize canvas bounding rect
    function resizeCanvas() {
      canvas.width = wrapper.offsetWidth;
      canvas.height = wrapper.offsetHeight;
      drawCover();
    }

    function drawCover() {
      // 1. Draw shiny rose gold gradient background
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#c9536a"); // Rose
      grad.addColorStop(0.5, "#f2b8c3"); // Rose light
      grad.addColorStop(1, "#c9a96e"); // Gold
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 2. Add decorative glitter particles
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      for (let i = 0; i < 350; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1 + Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Add stylish text overlay
      ctx.fillStyle = "white";
      ctx.font = "italic 300 24px 'Cormorant Garamond', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Scratch to reveal a compliment...", canvas.width / 2, canvas.height / 2);
    }

    // Set up scratch handlers
    canvas.addEventListener("mousedown", startScratching);
    canvas.addEventListener("touchstart", startScratching, { passive: true });

    function startScratching(e) {
      isDrawing = true;
      hasScrached = true;
      document.addEventListener("mousemove", scratchMove);
      document.addEventListener("touchmove", scratchMove, { passive: false });
      document.addEventListener("mouseup", stopScratching);
      document.addEventListener("touchend", stopScratching);
      
      scratch(e);
    }

    function scratchMove(e) {
      if (!isDrawing) return;
      if (e.cancelable) e.preventDefault();
      scratch(e);
    }

    function scratch(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      // Draw standard clear path
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    function stopScratching() {
      if (!isDrawing) return;
      isDrawing = false;

      document.removeEventListener("mousemove", scratchMove);
      document.removeEventListener("touchmove", scratchMove);
      document.removeEventListener("mouseup", stopScratching);
      document.removeEventListener("touchend", stopScratching);

      // Check how much is scratched
      checkScratchPercentage();
    }

    function checkScratchPercentage() {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imgData.data;
      let transparentCount = 0;

      // Scan every 16th pixel to save CPU performance
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] === 0) {
          transparentCount++;
        }
      }

      const totalScanned = pixels.length / 16;
      const percentage = (transparentCount / totalScanned) * 100;

      if (percentage > 55) {
        // Automatically reveal all
        canvas.classList.add("fade-out");
        setTimeout(() => {
          canvas.style.display = "none";
          // Trigger confetti burst on card
          triggerCardCelebration();
        }, 800);
      }
    }

    function triggerCardCelebration() {
      // Pick a random compliment
      const secBody = wrapper.querySelector(".secret-body");
      if (secBody) {
        secBody.textContent = complimentSecrets[Math.floor(Math.random() * complimentSecrets.length)];
      }

      // Small confetti explosion on the card
      for(let i=0; i<30; i++) {
        spawnSparkle(wrapper.offsetLeft + wrapper.offsetWidth/2, wrapper.offsetTop + wrapper.offsetHeight/2);
      }
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
  }

  /* ── 🌟 MULTI-CHAPTER LETTER TABS (TYPEWRITER) ── */
  let typewriterTimeout = null;

  function initLetterTabs() {
    const btns = document.querySelectorAll(".tab-btn");
    const container = document.getElementById("letter-typewriter-body");
    if (!container || btns.length === 0) return;

    // Run first tab automatically
    runTypewriter(container, letterChapters.spark);

    btns.forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("active")) return;

        btns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const key = btn.dataset.chapter;
        runTypewriter(container, letterChapters[key]);
      });
    });
  }

  function runTypewriter(container, text) {
    if (typewriterTimeout) {
      clearTimeout(typewriterTimeout);
    }

    container.innerHTML = "";
    let charIdx = 0;
    
    // Instead of doing it raw, we split paragraphs
    const paragraphs = text.split("\n\n");
    let currentParagraphIdx = 0;

    const letterBox = document.getElementById("letter-box");
    const skipTrigger = document.getElementById("letter-skip-trigger");

    function completeInstantly() {
      clearTimeout(typewriterTimeout);
      container.innerHTML = "";
      paragraphs.forEach(pText => {
        const p = document.createElement("p");
        p.className = "letter-body-p";
        p.textContent = pText;
        container.appendChild(p);
      });
      if (skipTrigger) {
        skipTrigger.style.opacity = "0";
        skipTrigger.style.pointerEvents = "none";
      }
      cleanupClickEvents();
    }

    function cleanupClickEvents() {
      if (letterBox) letterBox.onclick = null;
      if (skipTrigger) skipTrigger.onclick = null;
    }

    if (letterBox) {
      letterBox.style.cursor = "pointer";
      letterBox.onclick = completeInstantly;
    }
    if (skipTrigger) {
      skipTrigger.style.opacity = "0.75";
      skipTrigger.style.pointerEvents = "auto";
      skipTrigger.onclick = (e) => {
        e.stopPropagation();
        completeInstantly();
      };
    }

    function typeNextChar() {
      if (currentParagraphIdx >= paragraphs.length) {
        const typingEl = container.querySelector(".letter-body-p.typing");
        if (typingEl) typingEl.classList.remove("typing");
        if (skipTrigger) {
          skipTrigger.style.opacity = "0";
          skipTrigger.style.pointerEvents = "none";
        }
        cleanupClickEvents();
        return;
      }

      let p = container.children[currentParagraphIdx];
      if (!p) {
        const prevP = container.querySelector(".letter-body-p.typing");
        if (prevP) prevP.classList.remove("typing");

        p = document.createElement("p");
        p.className = "letter-body-p typing";
        container.appendChild(p);
      } else if (!p.classList.contains("typing")) {
        p.classList.add("typing");
      }

      const rawText = paragraphs[currentParagraphIdx];
      
      if (charIdx < rawText.length) {
        const char = rawText[charIdx];
        if (char === '*') {
          p.innerHTML += char;
        } else {
          p.textContent += char;
        }
        
        charIdx++;
        // Organic dynamic speed variation (simulates human typing)
        const delay = 5 + Math.random() * 15;
        typewriterTimeout = setTimeout(typeNextChar, delay);
      } else {
        p.classList.remove("typing");
        currentParagraphIdx++;
        charIdx = 0;
        typewriterTimeout = setTimeout(typeNextChar, 100);
      }
    }

    typeNextChar();
  }

  /* ── 🌟 CURATED PLAYLIST & PLAYER ── */
  let isPlaying = false;
  let visualizerAnimFrame = null;

  function initMusicPlayer() {
    const btn = document.getElementById("music-trigger-btn");
    const dash = document.getElementById("music-dashboard");
    const select = document.getElementById("playlist-select");
    const vol = document.getElementById("music-vol");
    const disc = dash.querySelector(".spinning-disc");
    const icon = btn.querySelector("svg");

    if (!btn || !dash || !select) return;

    // Load first track details
    updateSongDetails();

    btn.addEventListener("click", () => {
      if (!isPlaying) {
        if (!audio.src) {
          audio.src = playlist[currentTrackIdx].url;
        }
        audio.play().then(() => {
          updatePlayerUI(true);
        }).catch(e => {
          console.log("Audio play failed: ", e);
        });
      } else {
        audio.pause();
        updatePlayerUI(false);
      }
    });

    select.addEventListener("change", (e) => {
      currentTrackIdx = parseInt(e.target.value);
      updateSongDetails();
      if (isPlaying) {
        audio.src = playlist[currentTrackIdx].url;
        audio.play().catch(err => console.log(err));
      } else {
        audio.src = playlist[currentTrackIdx].url;
      }
    });

    vol.addEventListener("input", (e) => {
      audio.volume = parseFloat(e.target.value);
    });

    // Visualizer loop (procedural visualizer to avoid CORS blockers)
    const canvas = document.getElementById("visualizer-canvas");
    const ctx = canvas.getContext("2d");
    let waveOffset = 0;

    function drawProceduralVisualizer() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const count = 7;
      const spacing = canvas.width / count;
      
      ctx.fillStyle = "var(--rose)";
      for (let i = 0; i < count; i++) {
        let height = 3;
        if (isPlaying) {
          // Procedural animated sine height
          height = 4 + Math.abs(Math.sin(waveOffset + i * 0.8)) * 14;
        }
        
        ctx.beginPath();
        // Draw elegant rounded capsules
        ctx.roundRect(i * spacing + 2, canvas.height - height, 4, height, 2);
        ctx.fill();
      }
      
      waveOffset += 0.12;
      visualizerAnimFrame = requestAnimationFrame(drawProceduralVisualizer);
    }
    drawProceduralVisualizer();
  }

  function updateSongDetails() {
    const dash = document.getElementById("music-dashboard");
    const name = dash.querySelector(".meta-title");
    const artist = dash.querySelector(".meta-artist");
    name.textContent = playlist[currentTrackIdx].title;
    artist.textContent = playlist[currentTrackIdx].artist;
  }

  function updatePlayerUI(playingState) {
    isPlaying = playingState;
    const btn = document.getElementById("music-trigger-btn");
    const dash = document.getElementById("music-dashboard");
    const disc = dash.querySelector(".spinning-disc");
    const icon = btn.querySelector("svg");

    if (playingState) {
      dash.classList.add("visible");
      disc.classList.add("spinning");
      icon.innerHTML = '<rect x="6" y="4" width="4" height="16" fill="white"/><rect x="14" y="4" width="4" height="16" fill="white"/>';
    } else {
      disc.classList.remove("spinning");
      icon.innerHTML = '<path d="M8 5v14l11-7z" fill="white"/>';
    }
  }

  /* ── 🌟 CONFETTI ENGINE ── */
  function triggerConfettiExplosion() {
    const canvas = document.getElementById("confetti-engine-canvas");
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ctx = canvas.getContext("2d");
    const colors = ['#c9536a', '#f2b8c3', '#c9a96e', '#f0ddb8', '#ffffff', '#ED93B1', '#AFA9EC'];
    const pCount = 140;
    const particles = Array.from({ length: pCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: 3 + Math.random() * 4,
      d: 1.5 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: Math.random() * 360,
      rotateSpeed: Math.random() * 2 - 1,
      w: 8 + Math.random() * 8,
      h: 4 + Math.random() * 4,
      sway: Math.random() * 10
    }));

    let animFrame = null;
    let frameCount = 0;

    function renderConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.w / 2, p.h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        p.y += p.d;
        p.angle += p.rotateSpeed;
        p.x += Math.sin(frameCount * 0.02 + p.sway) * 0.8;

        if (p.y > canvas.height) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
      });

      frameCount++;
      if (frameCount < 480) { // Limit duration to avoid background memory leaks
        animFrame = requestAnimationFrame(renderConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    renderConfetti();
  }

  function triggerCardCelebration() {
    // Canvas heart confetti trigger
    triggerConfettiExplosion();
  }

  /* ── 🌟 SCROLL REVEAL INTERSECTIONS ── */
  function initScrollReveal() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll(".timeline-node").forEach(node => obs.observe(node));

    const finaleObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          triggerConfettiExplosion();
        }
      });
    }, { threshold: 0.3 });
    const finale = document.querySelector(".finale-section");
    if (finale) finaleObs.observe(finale);
  }

  /* ── 🌟 INTERACTIVE BLOSSOM SHOWER ── */
  function initBlossomShower() {
    const btn = document.getElementById("blossom-shower-trigger");
    if (!btn) return;
    
    btn.addEventListener("click", () => {
      const rect = btn.getBoundingClientRect();
      for (let i = 0; i < 25; i++) {
        spawnSparkle(rect.left + rect.width / 2 + (Math.random() * 40 - 20), rect.top + rect.height / 2 + (Math.random() * 40 - 20));
      }
      
      const container = document.getElementById("petals");
      const colors = ['#f2b8c3', '#fcd9e0', '#f0ddb8', '#fbeaed', '#e8c9d0', '#f7e4e8'];
      
      for (let i = 0; i < 80; i++) {
        setTimeout(() => {
          createPetal(container, colors, false);
        }, i * 45);
      }
      
      triggerConfettiExplosion();
    });
  }

  // Handle window resizing
  window.addEventListener("resize", () => {
    const conf = document.getElementById("confetti-engine-canvas");
    if (conf) {
      conf.width = window.innerWidth;
      conf.height = window.innerHeight;
    }
  });

})();
