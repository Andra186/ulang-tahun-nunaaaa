/**
 * ============================================================================
 *  THE BIRTHDAY FOLIO — INTERACTIVE ENGINE
 *  - Choreographed Harry Potter Wax-Seal Envelope & Typewriter Letter
 *  - Living Moving Polaroid Collage + 26 Flippable Scrapbook Polaroids
 *  - Instant SX-70 Developing Photo Drawer
 *  - Interactive Cheesecake Candles (Click + Microphone Blow) & Black Cat Petting
 *  - Ambient Stardust + Royal Blue & Gold Confetti + Celestial Music Box
 * ============================================================================
 */

(function () {
  "use strict";

  const C = window.BIRTHDAY_CONTENT;
  if (!C) return;

  // DOM References
  const body = document.body;
  const envelopeStage = document.getElementById("envelopeStage");
  const envelopeWrap = document.getElementById("envelopeWrap");
  const envelopeEl = document.getElementById("envelope");
  const waxSealBtn = document.getElementById("waxSealBtn");
  const letterSheet = document.getElementById("letterSheet");
  const letterTypedContainer = document.getElementById("letterTypedContainer");
  const letterFoot = document.getElementById("letterFoot");
  const btnSkipTyping = document.getElementById("btnSkipTyping");
  const btnEnterScrapbook = document.getElementById("btnEnterScrapbook");
  const btnReopenLetter = document.getElementById("btnReopenLetter");
  const btnBackToEnvelope = document.getElementById("btnBackToEnvelope");
  const scrapbookMain = document.getElementById("scrapbookMain");

  const heroCollage = document.getElementById("heroCollage");
  const monoMosaic = document.getElementById("monoMosaic");
  const heroTypewriter = document.getElementById("heroTypewriter");
  const polaroidBoard = document.getElementById("polaroidBoard");

  // Instant Developing Polaroid
  const btnInstantSnapshot = document.getElementById("btnInstantSnapshot");
  const instantModal = document.getElementById("instantModal");
  const instantBackdrop = document.getElementById("instantBackdrop");
  const instantPolaroid = document.getElementById("instantPolaroid");
  const instantImg = document.getElementById("instantImg");
  const btnAnotherInstant = document.getElementById("btnAnotherInstant");
  const btnCloseInstant = document.getElementById("btnCloseInstant");

  // Cheesecake & Black Cat
  const catHotspot = document.getElementById("catHotspot");
  const catBubble = document.getElementById("catBubble");
  const catBubbleText = document.getElementById("catBubbleText");
  const catSparkles = document.getElementById("catSparkles");
  const candlelightGlow = document.getElementById("candlelightGlow");
  const candleUnits = Array.from(document.querySelectorAll(".candle-unit"));
  const candleStatus = document.getElementById("candleStatus");
  const candleStatusText = document.getElementById("candleStatusText");
  const btnBlowAll = document.getElementById("btnBlowAll");
  const btnMicBlow = document.getElementById("btnMicBlow");
  const micBtnLabel = document.getElementById("micBtnLabel");
  const btnRelight = document.getElementById("btnRelight");
  const wishReveal = document.getElementById("wishReveal");

  // Pockets & Lightbox
  const pocketsGrid = document.getElementById("pocketsGrid");
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  // Blooming Transition & Virtual Rose Bouquet
  const bloomTransition = document.getElementById("bloomTransition");
  const bloomField = document.getElementById("bloomField");
  const bouquetBtn = document.getElementById("bouquetBtn");
  const bouquetPetals = document.getElementById("bouquetPetals");
  const bouquetTagCard = document.getElementById("bouquetTagCard");
  const bouquetTitle = document.getElementById("bouquetTitle");
  const bouquetNoteText = document.getElementById("bouquetNoteText");

  const BLOOM_SPRITES = [
    "assets/bloom-1.png",
    "assets/bloom-2.png",
    "assets/bloom-3.png",
    "assets/bloom-4.png",
  ];
  let bouquetNoteIdx = 0;
  let bloomInProgress = false;

  // Audio
  const btnAudioToggle = document.getElementById("btnAudioToggle");
  const audioLabel = document.getElementById("audioLabel");

  // State
  let letterTypingAbort = false;
  let letterTypingDone = false;
  let activeChapter = "all";
  let filteredPhotos = [...C.photos];
  let currentLightboxIndex = 0;
  let catQuoteIdx = 0;
  let candlesBlown = [false, false, false];
  let micStream = null;
  let micRaf = null;
  let heroTypeTimer = null;

  /* ==========================================================================
     1. POPULATE STATIC TEXT FROM content.js
     ========================================================================== */
  function hydrateContent() {
    document.getElementById("stageKicker").textContent = C.recipient.dateStamp;
    document.getElementById("postmarkCity").textContent = C.envelope.postmarkCity;
    document.getElementById("postmarkNote").textContent = C.envelope.postmarkNote;
    document.getElementById("envTo").textContent = C.envelope.toLine;
    document.getElementById("envAddr1").textContent = C.envelope.addressLine1;
    document.getElementById("envAddr2").textContent = C.envelope.addressLine2;
    document.getElementById("sealMonogram").textContent = C.recipient.monogram;
    document.getElementById("sealHint").textContent = C.envelope.sealHint;

    document.getElementById("letterEyebrow").textContent = C.letter.eyebrow;
    document.getElementById("letterSalutation").textContent = C.letter.salutation;
    document.getElementById("letterClosing").textContent = C.letter.closing;
    document.getElementById("letterSignature").textContent = C.letter.signature;

    const heroEyeEl = document.getElementById("heroEyebrow");
    if (heroEyeEl) {
      if (C.hero.eyebrow) {
        heroEyeEl.textContent = C.hero.eyebrow;
      } else {
        const tagWrap = heroEyeEl.closest(".folio-tag");
        if (tagWrap) tagWrap.style.display = "none";
      }
    }
    document.getElementById("heroTitle").textContent = C.hero.title;
    document.getElementById("heroLead").textContent = C.hero.leadNote;

    document.getElementById("cakeEyebrow").textContent = C.cake.eyebrow;
    document.getElementById("cakeTitle").textContent = C.cake.title;
    document.getElementById("cakeSubtitle").textContent = C.cake.subtitle;
    document.getElementById("wishRevealTitle").textContent = C.cake.afterWishTitle;
    document.getElementById("wishRevealBody").textContent = C.cake.afterWishMessage;
    catBubbleText.textContent = C.cake.catLines[0];
    if (bouquetTitle && C.cake.bouquetTitle) {
      bouquetTitle.textContent = C.cake.bouquetTitle;
    }
    if (bouquetNoteText && C.cake.bouquetNotes?.length) {
      bouquetNoteText.textContent = C.cake.bouquetNotes[0];
    }

    if (C.playlist) {
      const pEye = document.getElementById("playlistEyebrow");
      const pTitle = document.getElementById("playlistTitle");
      const pSub = document.getElementById("playlistSubtitle");
      const pNote = document.getElementById("playlistNote");
      const pLink = document.getElementById("playlistExternalLink");
      const pFrame = document.getElementById("spotifyEmbedFrame");
      const pCover = document.getElementById("playlistCover");
      if (pEye) pEye.textContent = C.playlist.eyebrow;
      if (pTitle) pTitle.textContent = C.playlist.title;
      if (pSub) pSub.textContent = C.playlist.subtitle;
      if (pNote) pNote.textContent = C.playlist.note;
      if (pLink && C.playlist.spotifyUrl) pLink.href = C.playlist.spotifyUrl;
      if (pFrame && C.playlist.embedUrl) pFrame.src = C.playlist.embedUrl;
      if (pCover && C.playlist.coverImage) pCover.src = C.playlist.coverImage;
    }

    // Preload bloom transition sprites cleanly in background
    BLOOM_SPRITES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    document.getElementById("footerName").textContent = C.recipient.fullName;
  }

  /* ==========================================================================
     2. ACT I: CHOREOGRAPHED HARRY POTTER ENVELOPE & TYPEWRITER LETTER
     ========================================================================== */
  function openEnvelopeSequence() {
    if (envelopeEl.classList.contains("is-opening")) return;

    playChimeNote(523.25, 0.14);
    setTimeout(() => playChimeNote(659.25, 0.16), 120);
    setTimeout(() => playChimeNote(783.99, 0.2), 260);

    // Burst golden sparks around the wax seal
    const rect = waxSealBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);

    waxSealBtn.classList.add("is-cracked");
    envelopeEl.classList.add("is-opening");

    // Let flap fold open & letter peek out, then fade envelope and unfold parchment
    setTimeout(() => {
      envelopeWrap.classList.add("is-fading");
    }, 900);

    setTimeout(() => {
      envelopeWrap.classList.add("is-gone");
      envelopeStage.classList.add("letter-open");
      letterSheet.classList.add("is-visible");
      letterSheet.setAttribute("aria-hidden", "false");

      requestAnimationFrame(() => {
        letterSheet.classList.add("is-revealed");
        startLetterTypewriter();
      });
    }, 1480);
  }

  async function startLetterTypewriter() {
    letterTypingAbort = false;
    letterTypingDone = false;
    letterTypedContainer.innerHTML = "";
    letterFoot.classList.remove("is-shown");
    btnSkipTyping.classList.remove("is-hidden");

    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";

    for (let i = 0; i < C.letter.paragraphs.length; i++) {
      const p = document.createElement("p");
      letterTypedContainer.appendChild(p);
      const text = C.letter.paragraphs[i];
      p.appendChild(cursor);

      for (let c = 0; c < text.length; c++) {
        if (letterTypingAbort) {
          renderFullLetterImmediately();
          return;
        }
        cursor.insertAdjacentText("beforebegin", text[c]);
        const ch = text[c];
        const delay = ch === "." || ch === "!" || ch === "?" ? 140 : ch === "," || ch === "—" ? 75 : 22;
        await sleep(delay);
      }

      if (i < C.letter.paragraphs.length - 1) {
        await sleep(220);
      }
    }

    cursor.remove();
    finishLetterReveal();
  }

  function renderFullLetterImmediately() {
    letterTypingAbort = true;
    letterTypedContainer.innerHTML = "";
    C.letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterTypedContainer.appendChild(p);
    });
    finishLetterReveal();
  }

  function finishLetterReveal() {
    letterTypingDone = true;
    letterFoot.classList.add("is-shown");
    btnSkipTyping.classList.add("is-hidden");
  }

  function playBloomTransition(onMidpoint) {
    if (!bloomTransition || !bloomField || bloomInProgress) {
      onMidpoint();
      return;
    }
    bloomInProgress = true;
    bloomField.innerHTML = "";

    // Generate a lush full-viewport grid of 30 watercolor blossoms with organic jitter
    const cols = window.innerWidth < 640 ? 4 : 6;
    const rows = window.innerWidth < 640 ? 6 : 5;
    const baseSize = Math.max(window.innerWidth / cols, window.innerHeight / rows) * 1.58;

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const img = document.createElement("img");
        img.className = "bloom-flower";
        img.src = BLOOM_SPRITES[(idx + r) % BLOOM_SPRITES.length];
        img.alt = "";

        const xPct = ((c + 0.5) / cols) * 100 + (Math.random() - 0.5) * 9;
        const yPct = ((r + 0.5) / rows) * 100 + (Math.random() - 0.5) * 9;
        const size = baseSize * (0.9 + Math.random() * 0.34);
        const rotStart = -45 + Math.random() * 90;
        const rotEnd = -24 + Math.random() * 48;
        const distFromCenter = Math.hypot(xPct - 50, yPct - 50);
        const inDelay = Math.round(distFromCenter * 2.6 + Math.random() * 65);
        const outDelay = Math.round((70 - distFromCenter) * 2.4 + Math.random() * 65);

        img.style.setProperty("--b-x", `${xPct.toFixed(1)}%`);
        img.style.setProperty("--b-y", `${yPct.toFixed(1)}%`);
        img.style.setProperty("--b-size", `${Math.round(size)}px`);
        img.style.setProperty("--b-rot-start", `${Math.round(rotStart)}deg`);
        img.style.setProperty("--b-rot-end", `${Math.round(rotEnd)}deg`);
        img.style.setProperty("--b-delay", `${inDelay}ms`);
        img.style.setProperty("--b-out-delay", `${Math.max(0, outDelay)}ms`);
        img.style.setProperty("--b-out-x", `${Math.round((xPct - 50) * 1.4)}px`);
        img.style.setProperty("--b-out-y", `${Math.round((yPct - 50) * 1.4 - 20)}px`);

        bloomField.appendChild(img);
        idx++;
      }
    }

    bloomTransition.classList.remove("phase-cover", "phase-clear");
    bloomTransition.classList.add("is-playing");
    playChimeNote(523.25, 0.09, 1.3);
    setTimeout(() => playChimeNote(659.25, 0.09, 1.3), 130);
    setTimeout(() => playChimeNote(783.99, 0.1, 1.5), 270);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bloomTransition.classList.add("phase-cover");
      });
    });

    // Swap scene right when flowers fill the screen
    setTimeout(() => {
      onMidpoint();
    }, 740);

    // Hold full floral garden briefly, then part & fade to unveil the scrapbook
    setTimeout(() => {
      bloomTransition.classList.remove("phase-cover");
      bloomTransition.classList.add("phase-clear");
    }, 980);

    setTimeout(() => {
      bloomTransition.classList.remove("is-playing", "phase-clear");
      bloomField.innerHTML = "";
      bloomInProgress = false;
    }, 1820);
  }

  function enterScrapbook() {
    playBloomTransition(() => {
      envelopeStage.classList.add("is-dismissed");
      body.classList.remove("state-envelope");
      body.classList.add("state-scrapbook");
      scrapbookMain.classList.add("is-active");
      scrapbookMain.setAttribute("aria-hidden", "false");
      btnReopenLetter.classList.remove("is-hidden");

      window.scrollTo({ top: 0, behavior: "instant" });
      startHeroTypewriterLoop();
      observeReveals();
    });
  }

  function reopenLetterOverlay() {
    envelopeStage.classList.remove("is-dismissed");
    envelopeStage.classList.add("letter-open");
    envelopeWrap.classList.add("is-gone");
    letterSheet.classList.add("is-visible", "is-revealed");
    letterSheet.setAttribute("aria-hidden", "false");
    body.classList.add("state-envelope");
    body.classList.remove("state-scrapbook");
    if (!letterTypingDone) {
      renderFullLetterImmediately();
    }
  }

  function resetToClosedEnvelope() {
    envelopeStage.classList.remove("is-dismissed", "letter-open");
    envelopeWrap.classList.remove("is-fading", "is-gone");
    envelopeEl.classList.remove("is-opening");
    waxSealBtn.classList.remove("is-cracked");
    letterSheet.classList.remove("is-visible", "is-revealed");
    letterSheet.setAttribute("aria-hidden", "true");
    body.classList.add("state-envelope");
    body.classList.remove("state-scrapbook");
    btnReopenLetter.classList.add("is-hidden");
  }

  /* ==========================================================================
     3. SUBTLE MONOCHROME PHOTO MOSAIC BACKDROP + HERO POLAROID COLLAGE
     ========================================================================== */
  function buildMonoBackdrop() {
    if (!monoMosaic) return;
    // Exclude IG-story screenshot (id 8) from the background mosaic for cleanest texture
    const pool = C.photos.filter((p) => !p.cropStory);
    const colCount = 4;
    const durations = [98, 114, 106, 122];

    monoMosaic.innerHTML = "";
    for (let c = 0; c < colCount; c++) {
      const col = document.createElement("div");
      col.className = `mono-col ${c % 2 === 0 ? "drift-up" : "drift-down"}`;
      col.style.setProperty("--mono-dur", `${durations[c]}s`);

      // Build 6 unique photos per column, duplicated once for a seamless infinite loop
      const slice = [];
      for (let k = 0; k < 6; k++) {
        slice.push(pool[(c * 6 + k) % pool.length]);
      }
      const doubled = [...slice, ...slice];

      doubled.forEach((photo) => {
        const tile = document.createElement("div");
        tile.className = `mono-tile ${photo.orient === "landscape" ? "is-wide" : ""}`;
        tile.innerHTML = `<img src="${photo.src}" alt="" decoding="async" style="object-position:${photo.objectPos || "center"}" />`;
        col.appendChild(tile);
      });

      monoMosaic.appendChild(col);
    }
  }

  function buildHeroCollage() {
    const featured = C.photos.filter((p) => p.featured).slice(0, 4);
    const rotations = [-3.2, 2.8, 2.2, -2.5];
    const durations = [6.4, 7.6, 8.2, 6.9];

    heroCollage.innerHTML = "";
    featured.forEach((photo, idx) => {
      const card = document.createElement("div");
      card.className = `hero-float-card ${photo.orient === "landscape" ? "is-landscape" : ""}`;
      card.style.setProperty("--base-rot", `${rotations[idx]}deg`);
      card.style.setProperty("--drift-dur", `${durations[idx]}s`);
      card.style.setProperty("--drift-delay", `${-idx * 1.4}s`);
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Lihat foto: ${photo.caption}`);

      card.innerHTML = `
        <span class="washi-tape ${photo.tape}" style="--tape-rot:${idx % 2 === 0 ? -4 : 4}deg"></span>
        <div class="hero-float-img-wrap">
          <img src="${photo.src}" alt="${escapeHtml(photo.caption)}" style="object-position:${photo.objectPos || "center"}" />
        </div>
      `;

      const openPhoto = () => {
        const globalIdx = C.photos.findIndex((item) => item.id === photo.id);
        filteredPhotos = [...C.photos];
        openLightbox(globalIdx >= 0 ? globalIdx : 0);
      };

      card.addEventListener("click", openPhoto);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPhoto();
        }
      });

      heroCollage.appendChild(card);
    });
  }

  function startHeroTypewriterLoop() {
    if (heroTypeTimer) return;
    const lines = C.hero.typewriterLines;
    let lineIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = lines[lineIdx];
      if (!deleting) {
        charIdx++;
        heroTypewriter.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          if (lines.length === 1) return;
          deleting = true;
          heroTypeTimer = setTimeout(tick, 2400);
          return;
        }
        heroTypeTimer = setTimeout(tick, 46);
      } else {
        charIdx--;
        heroTypewriter.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % lines.length;
          heroTypeTimer = setTimeout(tick, 340);
          return;
        }
        heroTypeTimer = setTimeout(tick, 22);
      }
    }

    tick();
  }

  /* ==========================================================================
     4. INTERACTIVE POLAROID SCRAPBOOK GALLERY (CLEAN CHIN + 3D FLIP BACK)
     ========================================================================== */
  function renderPolaroidBoard() {
    filteredPhotos = [...C.photos];
    polaroidBoard.innerHTML = "";

    filteredPhotos.forEach((photo, idx) => {
      const item = document.createElement("article");
      item.className = `polaroid-item reveal ${photo.orient === "landscape" ? "is-landscape" : ""}`;
      item.style.transitionDelay = `${Math.min(idx * 40, 320)}ms`;

      const tapeRot = ((idx * 7) % 11) - 5;
      const kbDelay = -(idx * 1.3) % 14;

      item.innerHTML = `
        <div class="polaroid-card" style="--tilt:${photo.tilt}deg" tabindex="0" role="button" aria-label="Balik polaroid untuk membaca catatan">
          <span class="washi-tape ${photo.tape}" style="--tape-rot:${tapeRot}deg"></span>

          <!-- FRONT FACE (Pure classic Polaroid without caption underneath) -->
          <div class="polaroid-face polaroid-front">
            <div class="polaroid-frame-window">
              <img
                src="${photo.src}"
                alt="${escapeHtml(photo.caption)}"
                loading="lazy"
                class="${photo.cropStory ? "crop-story" : ""}"
                style="object-position:${photo.objectPos || "center"}; --kb-delay:${kbDelay}s"
              />
              <div class="polaroid-gloss" aria-hidden="true"></div>
              <button class="polaroid-zoom-btn" type="button" aria-label="Perbesar foto" title="Lihat foto penuh">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </button>
            </div>
          </div>

          <!-- BACK FACE (Secret Note) -->
          <div class="polaroid-face polaroid-back" aria-hidden="true">
            <div class="back-header">
              <span>${photo.dateLabel}</span>
              <span class="back-stamp">${C.recipient.monogram}</span>
            </div>
            <p class="back-note-text" data-full-note="${escapeHtml(photo.backNote)}"></p>
            <div class="back-footer">
              <span>UNTUK ${C.recipient.shortName.toUpperCase()}</span>
              <span>balik lagi ↺</span>
            </div>
          </div>
        </div>
      `;

      const card = item.querySelector(".polaroid-card");
      const zoomBtn = item.querySelector(".polaroid-zoom-btn");
      const backNoteEl = item.querySelector(".back-note-text");
      const backFace = item.querySelector(".polaroid-back");

      // Subtle 3D tilt following cursor
      item.addEventListener("pointermove", (e) => {
        if (card.classList.contains("is-flipped")) return;
        const rect = item.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotate(0deg) translateY(-8px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) scale(1.02)`;
      });

      item.addEventListener("pointerleave", () => {
        if (!card.classList.contains("is-flipped")) {
          card.style.transform = "";
        }
      });

      // Click to flip front <-> back with live typing animation on first reveal
      const toggleFlip = () => {
        const flipped = card.classList.toggle("is-flipped");
        card.style.transform = "";
        backFace.setAttribute("aria-hidden", flipped ? "false" : "true");
        playChimeNote(flipped ? 622.25 : 493.88, 0.08);
        if (flipped) {
          typeIntoElement(backNoteEl, photo.backNote, 18);
        }
      };

      card.addEventListener("click", (e) => {
        if (e.target.closest(".polaroid-zoom-btn")) return;
        toggleFlip();
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      });

      zoomBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(idx);
      });

      polaroidBoard.appendChild(item);
    });

    observeReveals();
  }

  function typeIntoElement(el, text, speedMs) {
    if (el._typeTimer) clearTimeout(el._typeTimer);
    el.textContent = "";
    let i = 0;
    function step() {
      i++;
      el.textContent = text.slice(0, i);
      if (i < text.length) {
        el._typeTimer = setTimeout(step, speedMs);
      }
    }
    step();
  }

  /* ==========================================================================
     5. INSTANT SX-70 DEVELOPING RANDOM POLAROID
     ========================================================================== */
  let lastInstantId = -1;

  function openInstantSnapshot() {
    let pick = C.photos[Math.floor(Math.random() * C.photos.length)];
    if (C.photos.length > 1 && pick.id === lastInstantId) {
      pick = C.photos[(C.photos.indexOf(pick) + 1) % C.photos.length];
    }
    lastInstantId = pick.id;

    instantModal.classList.add("is-open");
    instantModal.setAttribute("aria-hidden", "false");

    // Reset developing state
    instantPolaroid.classList.remove("ejecting", "developing");
    void instantPolaroid.offsetWidth;
    instantPolaroid.classList.add("ejecting", "developing");

    instantImg.src = pick.src;
    instantImg.style.objectPosition = pick.objectPos || "center";

    playChimeNote(440, 0.1);
    setTimeout(() => {
      instantPolaroid.classList.remove("developing");
    }, 360);
  }

  function closeInstantSnapshot() {
    instantModal.classList.remove("is-open");
    instantModal.setAttribute("aria-hidden", "true");
  }

  /* ==========================================================================
     6. INTERACTIVE CHEESECAKE CANDLES (CLICK + MIC BLOW) & BLACK CAT PETTING
     ========================================================================== */
  function setupCakeAndCat() {
    // Petting the black cat!
    catHotspot.addEventListener("click", () => {
      catQuoteIdx = (catQuoteIdx + 1) % C.cake.catLines.length;
      catBubbleText.textContent = C.cake.catLines[catQuoteIdx];
      catBubble.classList.remove("is-pop");
      void catBubble.offsetWidth;
      catBubble.classList.add("is-pop");
      playChimeNote(740, 0.09);
      setTimeout(() => playChimeNote(880, 0.08), 80);

      // Float tiny gold stars / blue hearts above the cat
      const symbols = ["✦", "♡", "♪", "✧"];
      for (let i = 0; i < 6; i++) {
        const sp = document.createElement("span");
        sp.className = "purr-spark";
        sp.textContent = symbols[i % symbols.length];
        sp.style.left = `${15 + Math.random() * 68}%`;
        sp.style.top = `${15 + Math.random() * 48}%`;
        sp.style.color = i % 2 === 0 ? "#b8924a" : "#3b6291";
        sp.style.animationDelay = `${i * 75}ms`;
        catSparkles.appendChild(sp);
        setTimeout(() => sp.remove(), 1500);
      }
    });

    // Clicking individual candles
    candleUnits.forEach((btn, idx) => {
      btn.addEventListener("click", () => blowCandle(idx));
    });

    btnBlowAll.addEventListener("click", () => {
      candleUnits.forEach((_, idx) => {
        setTimeout(() => blowCandle(idx), idx * 170);
      });
    });

    btnRelight.addEventListener("click", relightAllCandles);
    btnMicBlow.addEventListener("click", toggleMicBlow);

    // Interactive Virtual Rose Bouquet click -> floating mini blossoms + cycling sweet note
    if (bouquetBtn) {
      bouquetBtn.addEventListener("click", () => {
        const notes = C.cake.bouquetNotes || [];
        if (notes.length) {
          bouquetNoteIdx = (bouquetNoteIdx + 1) % notes.length;
          bouquetNoteText.textContent = notes[bouquetNoteIdx];
        }

        bouquetBtn.classList.remove("is-bloom-pop");
        bouquetTagCard.classList.remove("is-pop");
        void bouquetBtn.offsetWidth;
        bouquetBtn.classList.add("is-bloom-pop");
        bouquetTagCard.classList.add("is-pop");
        setTimeout(() => {
          bouquetBtn.classList.remove("is-bloom-pop");
          bouquetTagCard.classList.remove("is-pop");
        }, 320);

        playChimeNote(659.25, 0.08);
        setTimeout(() => playChimeNote(783.99, 0.08), 90);

        for (let i = 0; i < 6; i++) {
          const fl = document.createElement("img");
          fl.className = "floating-blossom";
          fl.src = BLOOM_SPRITES[i % BLOOM_SPRITES.length];
          fl.alt = "";
          fl.style.left = `${18 + Math.random() * 64}%`;
          fl.style.top = `${16 + Math.random() * 44}%`;
          fl.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 60)}px`);
          fl.style.setProperty("--dr", `${Math.round((Math.random() - 0.5) * 90)}deg`);
          fl.style.animationDelay = `${i * 75}ms`;
          bouquetPetals.appendChild(fl);
          setTimeout(() => fl.remove(), 1700);
        }
      });
    }
  }

  function blowCandle(idx) {
    if (candlesBlown[idx]) return;
    candlesBlown[idx] = true;
    candleUnits[idx].classList.add("is-blown");
    playSoftPuff();

    const remaining = candlesBlown.filter((b) => !b).length;
    if (remaining > 0) {
      candleStatusText.textContent = `Sisa ${remaining} lilin lagi`;
    } else {
      onAllCandlesBlown();
    }
  }

  function onAllCandlesBlown() {
    stopMicBlow();
    candlelightGlow.classList.add("is-out");
    candleStatus.classList.add("all-out");
    candleStatusText.textContent = "Yeay, semua lilinnya padam!";
    btnBlowAll.classList.add("is-hidden");
    btnMicBlow.classList.add("is-hidden");
    btnRelight.classList.remove("is-hidden");

    catBubbleText.textContent = "Yeay! Semoga doamu terkabul ya, Nuhaa! ✦";
    wishReveal.classList.add("is-shown");
    wishReveal.setAttribute("aria-hidden", "false");

    // Celebratory luxury blue & champagne-gold confetti burst!
    triggerCelebrationConfetti();
    playBirthdayArpeggio();
  }

  function relightAllCandles() {
    candlesBlown = [false, false, false];
    candleUnits.forEach((u) => u.classList.remove("is-blown"));
    candlelightGlow.classList.remove("is-out");
    candleStatus.classList.remove("all-out");
    candleStatusText.textContent = "3 lilin nyala lagi — make a wish!";
    btnBlowAll.classList.remove("is-hidden");
    btnMicBlow.classList.remove("is-hidden");
    btnRelight.classList.add("is-hidden");
    wishReveal.classList.remove("is-shown");
    wishReveal.setAttribute("aria-hidden", "true");
    catBubbleText.textContent = C.cake.catLines[0] || "Meow~";
  }

  async function toggleMicBlow() {
    if (micStream) {
      stopMicBlow();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      candleStatusText.textContent = "Mic nggak kebaca — klik lilinnya aja ya!";
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = getAudioContext();
      const src = ctx.createMediaStreamSource(micStream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      src.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      btnMicBlow.classList.add("is-listening");
      micBtnLabel.textContent = "Tiup sekarang...";
      candleStatusText.textContent = "Mic aktif — tiup pelan ke layar!";

      let sustainedFrames = 0;
      const listen = () => {
        if (!micStream) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;

        if (avg > 42) {
          sustainedFrames++;
          if (sustainedFrames >= 5) {
            const nextLit = candlesBlown.findIndex((b) => !b);
            if (nextLit !== -1) {
              blowCandle(nextLit);
              sustainedFrames = 0;
            }
          }
        } else {
          sustainedFrames = Math.max(0, sustainedFrames - 1);
        }

        if (candlesBlown.some((b) => !b)) {
          micRaf = requestAnimationFrame(listen);
        }
      };
      listen();
    } catch {
      candleStatusText.textContent = "Izin mic ditolak — klik lilinnya langsung aja ya!";
    }
  }

  function stopMicBlow() {
    if (micRaf) cancelAnimationFrame(micRaf);
    micRaf = null;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    btnMicBlow.classList.remove("is-listening");
    micBtnLabel.textContent = "Tiup Pakai Mic";
  }

  /* ==========================================================================
     7. FOUR LINEN POCKET NOTES
     ========================================================================== */
  function buildPockets() {
    pocketsGrid.innerHTML = "";
    C.pocketNotes.forEach((note) => {
      const card = document.createElement("article");
      card.className = "pocket-card reveal";
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-expanded", "false");

      card.innerHTML = `
        <div class="pocket-insert">
          <span class="pocket-tag">${note.tag}</span>
          <h3 class="pocket-title">${escapeHtml(note.title)}</h3>
          <p class="pocket-body">${escapeHtml(note.body)}</p>
        </div>
        <div class="pocket-front">
          <span class="pocket-cta">Buka ↑</span>
        </div>
      `;

      const toggle = () => {
        const pulled = card.classList.toggle("is-pulled");
        card.setAttribute("aria-expanded", pulled ? "true" : "false");
        card.querySelector(".pocket-cta").textContent = pulled ? "Tutup ↓" : "Buka ↑";
        playChimeNote(pulled ? 587.33 : 440, 0.08);
      };

      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });

      pocketsGrid.appendChild(card);
    });
  }

  /* ==========================================================================
     8. FULLSCREEN PHOTO LIGHTBOX
     ========================================================================== */
  function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxSlide();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  function updateLightboxSlide() {
    const photo = filteredPhotos[currentLightboxIndex];
    if (!photo) return;
    lightboxImg.src = photo.src;
    lightboxImg.alt = "Foto kenangan";
  }

  /* ==========================================================================
     9. AMBIENT STARDUST CANVAS & LUXURY BLUE/GOLD CONFETTI
     ========================================================================== */
  const ambientCanvas = document.getElementById("ambientCanvas");
  const ambientCtx = ambientCanvas.getContext("2d");
  const confettiCanvas = document.getElementById("confettiCanvas");
  const confettiCtx = confettiCanvas.getContext("2d");

  let motes = [];
  let burstParticles = [];
  let confettiPieces = [];

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [ambientCanvas, confettiCanvas].forEach((cv) => {
      cv.width = window.innerWidth * dpr;
      cv.height = window.innerHeight * dpr;
      cv.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }

  function initAmbientMotes() {
    motes = Array.from({ length: 42 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.12 - Math.random() * 0.25,
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function spawnBurst(x, y, count) {
    const colors = ["#d9bb7a", "#b8924a", "#6e92b8", "#faf7f0"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 4.2;
      burstParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.1,
        r: 1.5 + Math.random() * 2.6,
        life: 1,
        decay: 0.015 + Math.random() * 0.015,
        color: colors[i % colors.length],
      });
    }
  }

  function triggerCelebrationConfetti() {
    const palette = ["#1b365d", "#3b6291", "#6e92b8", "#b8924a", "#d9bb7a", "#faf7f0"];
    for (let i = 0; i < 115; i++) {
      confettiPieces.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 260,
        w: 5 + Math.random() * 7,
        h: 8 + Math.random() * 10,
        vx: (Math.random() - 0.5) * 2.4,
        vy: 1.8 + Math.random() * 3.1,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 7,
        color: palette[i % palette.length],
        opacity: 0.92,
      });
    }
  }

  // Gentle wand-stardust trail on pointer move
  let lastTrailTime = 0;
  window.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastTrailTime < 55) return;
    lastTrailTime = now;
    burstParticles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.35 - Math.random() * 0.4,
      r: 1.2 + Math.random() * 1.4,
      life: 0.72,
      decay: 0.025,
      color: "#d9bb7a",
    });
  });

  function renderAnimationLoop() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Ambient floating dust motes (warm antique gold across the dark monochrome backdrop)
    ambientCtx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.x += m.vx;
      m.y += m.vy;
      m.phase += 0.018;
      if (m.y < -10) {
        m.y = h + 10;
        m.x = Math.random() * w;
      }
      if (m.x < -10) m.x = w + 10;
      if (m.x > w + 10) m.x = -10;

      const twinkle = 0.55 + 0.45 * Math.sin(m.phase);
      ambientCtx.beginPath();
      ambientCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ambientCtx.fillStyle = `rgba(217, 187, 122, ${(m.alpha * twinkle).toFixed(3)})`;
      ambientCtx.fill();
    }

    // Spark bursts & confetti
    confettiCtx.clearRect(0, 0, w, h);
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.life -= p.decay;
      if (p.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }
      confettiCtx.globalAlpha = p.life;
      confettiCtx.fillStyle = p.color;
      confettiCtx.beginPath();
      confettiCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      confettiCtx.fill();
    }

    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      const cf = confettiPieces[i];
      cf.x += cf.vx + Math.sin(cf.y * 0.015) * 0.5;
      cf.y += cf.vy;
      cf.rot += cf.vrot;
      if (cf.y > h + 30) {
        confettiPieces.splice(i, 1);
        continue;
      }
      confettiCtx.save();
      confettiCtx.globalAlpha = cf.opacity;
      confettiCtx.translate(cf.x, cf.y);
      confettiCtx.rotate((cf.rot * Math.PI) / 180);
      confettiCtx.fillStyle = cf.color;
      confettiCtx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h);
      confettiCtx.restore();
    }

    confettiCtx.globalAlpha = 1;
    requestAnimationFrame(renderAnimationLoop);
  }

  /* ==========================================================================
     10. GENTLE CELESTIAL MUSIC BOX (WEB AUDIO API) + OPTIONAL CUSTOM MP3
     ========================================================================== */
  let audioCtx = null;
  let musicPlaying = false;
  let musicInterval = null;
  let customAudioEl = null;

  function getAudioContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playChimeNote(freq, volume = 0.1, duration = 1.2) {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Blooming Transition & Virtual Rose Bouquet
  const bloomTransition = document.getElementById("bloomTransition");
  const bloomField = document.getElementById("bloomField");
  const bouquetBtn = document.getElementById("bouquetBtn");
  const bouquetPetals = document.getElementById("bouquetPetals");
  const bouquetTagCard = document.getElementById("bouquetTagCard");
  const bouquetTitle = document.getElementById("bouquetTitle");
  const bouquetNoteText = document.getElementById("bouquetNoteText");

  const BLOOM_SPRITES = [
    "assets/bloom-1.png",
    "assets/bloom-2.png",
    "assets/bloom-3.png",
    "assets/bloom-4.png",
  ];
  let bouquetNoteIdx = 0;
  let bloomInProgress = false;

  // Audio blocked until user gesture
    }
  }

  function playSoftPuff() {
    try {
      const ctx = getAudioContext();
      const bufferSize = ctx.sampleRate * 0.16;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 650;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    } catch {
      // ignore
    }
  }

  function playBirthdayArpeggio() {
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => playChimeNote(n, 0.11, 1.8), idx * 140);
    });
  }

  function toggleBackgroundMusic() {
    if (C.audio.customTrackUrl) {
      if (!customAudioEl) {
        customAudioEl = new Audio(C.audio.customTrackUrl);
        customAudioEl.loop = true;
        customAudioEl.volume = 0.45;
      }
      if (musicPlaying) {
        customAudioEl.pause();
        musicPlaying = false;
      } else {
        customAudioEl.play().catch(() => {});
        musicPlaying = true;
      }
      updateAudioBtnUI();
      return;
    }

    // Original gentle celestial music box melody (F major / D minor nostalgic waltz)
    if (musicPlaying) {
      clearInterval(musicInterval);
      musicInterval = null;
      musicPlaying = false;
      updateAudioBtnUI();
      return;
    }

    const melody = [
      349.23, 440.0, 523.25, 659.25, 587.33, 523.25,
      392.0, 493.88, 587.33, 783.99, 659.25, 587.33,
      329.63, 440.0, 523.25, 659.25, 587.33, 440.0,
      349.23, 440.0, 523.25, 440.0, 392.0, 0,
    ];
    let step = 0;
    musicPlaying = true;
    updateAudioBtnUI();

    const playNext = () => {
      const freq = melody[step % melody.length];
      if (freq > 0) {
        playChimeNote(freq, 0.065, 1.7);
      }
      step++;
    };
    playNext();
    musicInterval = setInterval(playNext, 540);
  }

  function updateAudioBtnUI() {
    btnAudioToggle.classList.toggle("is-active", musicPlaying);
    btnAudioToggle.setAttribute("aria-pressed", musicPlaying ? "true" : "false");
    audioLabel.textContent = musicPlaying ? "Musik: On" : "Musik";
  }

  /* ==========================================================================
     11. SCROLL REVEAL OBSERVER & HELPERS
     ========================================================================== */
  let revealObserver = null;
  function observeReveals() {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-inview");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
    }
    document.querySelectorAll(".reveal:not(.is-inview)").forEach((el) => {
      revealObserver.observe(el);
    });
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==========================================================================
     12. WIRE ALL EVENT LISTENERS & BOOT
     ========================================================================== */
  function init() {
    hydrateContent();
    buildMonoBackdrop();
    buildHeroCollage();
    renderPolaroidBoard();
    buildPockets();
    setupCakeAndCat();

    resizeCanvases();
    initAmbientMotes();
    renderAnimationLoop();
    window.addEventListener("resize", resizeCanvases);

    // Envelope & Letter actions
    waxSealBtn.addEventListener("click", openEnvelopeSequence);
    envelopeEl.addEventListener("click", (e) => {
      if (e.target.closest("#waxSealBtn") || !envelopeEl.classList.contains("is-opening")) {
        openEnvelopeSequence();
      }
    });
    btnSkipTyping.addEventListener("click", renderFullLetterImmediately);
    btnEnterScrapbook.addEventListener("click", enterScrapbook);
    btnReopenLetter.addEventListener("click", reopenLetterOverlay);
    btnBackToEnvelope.addEventListener("click", resetToClosedEnvelope);

    // Instant SX-70 Developing Polaroid
    btnInstantSnapshot.addEventListener("click", openInstantSnapshot);
    btnAnotherInstant.addEventListener("click", openInstantSnapshot);
    btnCloseInstant.addEventListener("click", closeInstantSnapshot);
    instantBackdrop.addEventListener("click", closeInstantSnapshot);

    // Lightbox
    lightboxClose.addEventListener("click", closeLightbox);
    lightboxBackdrop.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
      updateLightboxSlide();
    });
    lightboxNext.addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex + 1) % filteredPhotos.length;
      updateLightboxSlide();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.classList.contains("is-open")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") lightboxPrev.click();
        if (e.key === "ArrowRight") lightboxNext.click();
      } else if (instantModal.classList.contains("is-open") && e.key === "Escape") {
        closeInstantSnapshot();
      }
    });

    // Music toggle
    btnAudioToggle.addEventListener("click", toggleBackgroundMusic);

    // Pause built-in music box automatically when user interacts with Spotify embed
    window.addEventListener("blur", () => {
      if (document.activeElement && document.activeElement.id === "spotifyEmbedFrame" && musicPlaying) {
        toggleBackgroundMusic();
      }
    });
  }

  init();
})();
