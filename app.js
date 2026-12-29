/**
 * Saraswati for TV — Core Controller (v26 — PW Videos Only Edition)
 * Includes:
 *  - Strict Physics Wallah (PW) only filter — 10 videos per chapter
 *  - Neutral brand logo slot (NO unauthorized PW logo until approved)
 *  - Single-subject view (Physics shows ONLY Physics, full line-by-line chapters below)
 *  - Fixed Doubt Session (Live Cloudflare Worker + Voice + Smart Offline Backup)
 *  - Full-syllabus Multi-Section Exam Engine (Classes 6–12: UT, Half-Yearly, Pre-Board, Annual, Board)
 */
(function () {
  const state = {
    cls: "11",
    lang: "hg",
    activeSubjectId: "physics",
    selectedExamType: "unit_test",
    exam: null,
    lastNav: "home",
    activeChapter: null
  };

  const $ = id => document.getElementById(id);

  // Allow official partner logo injection ONLY after approval
  if (window.PW_CONFIG && window.PW_CONFIG.PARTNER_LOGO_URL) {
    $("brandLogoBox").innerHTML = `<img src="${window.PW_CONFIG.PARTNER_LOGO_URL}" alt="Partner Logo" style="width:100%;height:100%;object-fit:contain;border-radius:12px;" />`;
  }

  function showView(name) {
    document.querySelectorAll(".view-panel").forEach(v => v.classList.remove("active"));
    const el = $(`view-${name}`);
    if (el) el.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.nav === name);
    });
    state.lastNav = name;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyLanguage() {
    const l = state.lang;
    const heroTitle = $("heroTitle");
    const heroDesc = $("heroDesc");
    if (l === "hi") {
      heroTitle.textContent = "सरस्वती फॉर टीवी — PW वीडियो एडिशन";
      heroDesc.textContent = "छात्रों के लिए पूरी तरह मुफ़्त। हर विषय में केवल उसी के पूरे अध्याय लाइन-वाइज़ दिखेंगे, और हर अध्याय के लिए केवल Physics Wallah (PW) के 10-10 वीडियो आएँगे। आधिकारिक PW लोगो उनकी अनुमति मिलने के बाद ही जोड़ा जाएगा।";
    } else if (l === "en") {
      heroTitle.textContent = "Saraswati for TV — PW Videos Edition";
      heroDesc.textContent = "Completely free for students. Each subject shows only its full line-by-line chapters, with 10 Physics Wallah (PW)-only videos per chapter. Official PW logo slot is kept blank pending approval.";
    } else {
      heroTitle.textContent = "Welcome to Saraswati for TV";
      heroDesc.textContent = "Completely free for students. Har subject mein sirf usi ke poore chapters line-wise dikhenge — aur har chapter mein 10 Physics Wallah (PW) ke videos hi aayenge. Official PW logo approval ke baad add hoga.";
    }
    $("subjHeading").textContent = `Subjects — Class ${state.cls}`;
    $("doubtStatusChip").textContent = `Ready • Class ${state.cls}`;
  }

  // ===== HOME SUBJECT GRID =====
  function renderHomeSubjects() {
    const grid = $("subjectGrid");
    const subjects = window.SYLLABUS_DATA.getSubjects(state.cls);
    grid.innerHTML = "";

    subjects.forEach((s, idx) => {
      const chapters = window.SYLLABUS_DATA.getChapters(state.cls, s.id);
      const card = document.createElement("button");
      card.className = "subject-card focusable";
      card.style.animationDelay = `${idx * 45}ms`;
      card.innerHTML = `
        <div class="subject-icon">${s.icon}</div>
        <h3>${state.lang === "hi" ? s.hi : s.name}</h3>
        <p>${s.desc}</p>
        <div class="subject-meta">
          <span class="chip purple">${chapters.length} Chapters</span>
          <span class="chip green">${chapters.length * 10} PW Videos</span>
          <span class="chip">${s.tag}</span>
        </div>
      `;
      card.addEventListener("click", () => openSubjectView(s.id));
      grid.appendChild(card);
    });
  }

  // ===== SINGLE-SUBJECT FULL CHAPTER VIEW (ONLY THAT SUBJECT!) =====
  function openSubjectView(subjectId) {
    state.activeSubjectId = subjectId;
    const subjects = window.SYLLABUS_DATA.getSubjects(state.cls);
    const subj = subjects.find(s => s.id === subjectId) || subjects[0];
    const chapters = window.SYLLABUS_DATA.getChapters(state.cls, subj.id);

    $("subjIcon").textContent = subj.icon;
    $("subjTitle").textContent = state.lang === "hi" ? `${subj.hi} (${subj.name})` : `${subj.name} — ${subj.hi}`;
    $("subjMeta").textContent = `Class ${state.cls} • ${subj.tag} • Full Line-by-Line Syllabus • ${chapters.length} Chapters • 10 PW Videos Each`;
    $("chaptersLabel").textContent = `${subj.name} — Complete Chapters (Line-by-Line)`;
    $("chaptersCount").textContent = `${chapters.length} Chapters (${chapters.length * 10} PW Videos)`;
    $("chapterDetailBox").style.display = "none";

    const list = $("chapterListFull");
    list.innerHTML = "";

    chapters.forEach((ch, idx) => {
      const row = document.createElement("div");
      row.className = "chapter-row focusable";
      row.tabIndex = 0;
      row.style.animationDelay = `${idx * 40}ms`;
      row.innerHTML = `
        <div class="chapter-row-left">
          <div class="chapter-num">${String(ch.no).padStart(2, "0")}</div>
          <div class="chapter-info">
            <h4>${ch.title}</h4>
            <p>${ch.unit} • ${ch.topics.join(" • ")}</p>
          </div>
        </div>
        <div class="chapter-row-right">
          <span class="marks-pill">${ch.marks}</span>
          <button class="btn-primary focusable ch-pw-btn" style="padding:8px 14px; font-size:13px;">▶ 10 PW Videos</button>
          <button class="btn-secondary focusable ch-doubt-btn" style="padding:8px 14px; font-size:13px;">Doubt</button>
        </div>
      `;
      row.querySelector(".ch-pw-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        openPWChapterVideos(subj, ch);
      });
      row.querySelector(".ch-doubt-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToDoubtWithPrompt(`${subj.name} Chapter ${ch.no}: ${ch.title} ke important formulas aur exam tips samjhao`);
      });
      row.addEventListener("click", () => openPWChapterVideos(subj, ch));
      list.appendChild(row);
    });

    showView("subject");
  }

  // ===== PW-ONLY 10-VIDEO CHAPTER PLAYER =====
  async function openPWChapterVideos(subj, ch) {
    state.activeChapter = ch;
    $("pwVidHeading").textContent = `Ch ${ch.no}: ${ch.title}`;
    $("pwVidMeta").textContent = `Class ${state.cls} ${subj.name} • Strict Filter: Keval Physics Wallah (PW) Teachers • 10 Videos`;
    $("pwNowPlaying").textContent = "Loading 10 Physics Wallah (PW) lectures...";
    $("pwOpenYtLink").style.display = "none";
    $("pwVideosGrid").innerHTML = "";
    $("pwPlayerWrap").innerHTML = `
      <div class="pw-player-empty">
        <div style="font-size:34px;">⏳</div>
        <strong>PW Lectures load ho rahe hain...</strong>
        <span style="font-size:13px; opacity:0.8;">Non-PW channels filtered out</span>
      </div>
    `;
    showView("pwVideos");

    const videos = await window.PW_CONFIG.fetch10PWVideos(state.cls, subj.name, ch);
    renderPWVideosGrid(videos, subj, ch);
  }

  function renderPWVideosGrid(videos, subj, ch) {
    const grid = $("pwVideosGrid");
    grid.innerHTML = "";
    $("pwNowPlaying").textContent = `${videos.length} PW-Only lectures ready — click any card to play`;

    const playVideo = (v, cardEl) => {
      document.querySelectorAll(".pw-video-card").forEach(c => c.classList.remove("playing"));
      if (cardEl) cardEl.classList.add("playing");

      const wrap = $("pwPlayerWrap");
      const ytLink = $("pwOpenYtLink");
      ytLink.href = v.ytSearchUrl;
      ytLink.style.display = "inline-flex";
      $("pwNowPlaying").textContent = `▶ Lecture ${v.no}: ${v.title || v.label} (${v.channel || "Physics Wallah"})`;

      if (v.videoId) {
        wrap.innerHTML = `<iframe
          src="https://www.youtube-nocookie.com/embed/${v.videoId}?autoplay=1&playsinline=1&rel=0"
          title="${v.title || v.label}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      } else {
        wrap.innerHTML = `
          <div class="pw-player-empty">
            <div style="font-size:40px;">📺</div>
            <strong>${v.label} (PW Only)</strong>
            <span style="font-size:14px; opacity:0.85; max-width:520px;">Live YouTube API se direct embed ID abhi load nahi hua, lekin niche button se seedha <strong>Physics Wallah</strong> ka exact lecture YouTube par khulega.</span>
            <a href="${v.ytSearchUrl}" target="_blank" rel="noopener noreferrer" class="btn-white focusable" style="text-decoration:none; margin-top:8px;">▶ Open PW Lecture on YouTube</a>
          </div>
        `;
      }
    };

    videos.forEach((v, idx) => {
      const card = document.createElement("button");
      card.className = "pw-video-card focusable";
      card.innerHTML = `
        <div class="pw-thumb-box">
          ${v.thumb ? `<img src="${v.thumb}" alt="PW lecture thumbnail" />` : `<span style="font-size:15px;">${v.tag}</span><span style="font-size:11px; opacity:0.8; margin-top:4px;">PW Only</span>`}
          <span class="pw-badge-num">#${v.no}</span>
          <span class="pw-badge-only">PW ONLY</span>
        </div>
        <div style="font-size:14px; font-weight:800; color:var(--text);">${v.title || v.label}</div>
        <div style="font-size:12px; color:var(--muted);">${v.channel || "Physics Wallah (Filtered)"}</div>
      `;
      card.addEventListener("click", () => playVideo(v, card));
      grid.appendChild(card);

      if (idx === 0) playVideo(v, card);
    });
  }

  // ===== DOUBT SESSION =====
  function populateSubjectSelect(selectEl, selectedId) {
    const subjects = window.SYLLABUS_DATA.getSubjects(state.cls);
    selectEl.innerHTML = subjects
      .map(s => `<option value="${s.id}" ${s.id === selectedId ? "selected" : ""}>${s.icon} ${s.name} (${s.hi})</option>`)
      .join("");
  }

  function appendDoubtMsg(role, text, badge = "") {
    const log = $("doubtChatLog");
    const div = document.createElement("div");
    div.className = `msg ${role}`;
    if (badge) {
      const b = document.createElement("span");
      b.className = "msg-badge";
      b.textContent = badge;
      div.appendChild(b);
    }
    const p = document.createElement("div");
    p.textContent = text;
    div.appendChild(p);
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  async function sendDoubt(textOverride) {
    const input = $("doubtInput");
    const q = (textOverride !== undefined ? textOverride : input.value).trim();
    if (!q) return;

    input.value = "";
    appendDoubtMsg("user", q);
    const subj = $("doubtSubject").value || state.activeSubjectId;
    const chip = $("doubtStatusChip");
    chip.textContent = "Thinking...";

    const result = await window.DOUBT_SOLVER.ask(q, {
      classLevel: state.cls,
      subject: subj,
      language: state.lang
    });

    chip.textContent = `Ready • Class ${state.cls}`;
    if (result) appendDoubtMsg("ai", result.text, result.badge);
  }

  function jumpToDoubtWithPrompt(promptText) {
    showView("doubt");
    populateSubjectSelect($("doubtSubject"), state.activeSubjectId);
    sendDoubt(promptText);
  }

  function initDoubtSession() {
    populateSubjectSelect($("doubtSubject"), state.activeSubjectId);
    const qList = $("quickDoubtList");
    qList.innerHTML = "";
    window.DOUBT_SOLVER.quickDoubts.forEach(item => {
      const btn = document.createElement("button");
      btn.className = "quick-doubt-btn focusable";
      btn.textContent = item;
      btn.addEventListener("click", () => sendDoubt(item));
      qList.appendChild(btn);
    });

    if ($("doubtChatLog").children.length === 0) {
      appendDoubtMsg(
        "ai",
        "Namaste! Main Saraswati AI Guru hoon. Koi bhi formula, derivation, numerical ya concept doubt type karein ya 🎤 Speak button se bolein. Live server busy ho toh Smart Offline Solver turant jawab dega!",
        "Doubt Session Ready ✓"
      );
    }
  }

  function startVoiceInput() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      appendDoubtMsg("ai", "Is TV browser mein voice recognition supported nahi hai. Please keyboard/remote se type karein ya Quick Doubts select karein.", "Mic Notice");
      return;
    }
    const rec = new SpeechRec();
    rec.lang = state.lang === "en" ? "en-IN" : "hi-IN";
    $("doubtMicBtn").textContent = "🎙 Listening...";
    rec.onresult = e => {
      const spoken = e.results[0][0].transcript;
      $("doubtInput").value = spoken;
      $("doubtMicBtn").textContent = "🎤 Speak";
      sendDoubt(spoken);
    };
    rec.onerror = () => { $("doubtMicBtn").textContent = "🎤 Speak"; };
    rec.onend = () => { $("doubtMicBtn").textContent = "🎤 Speak"; };
    rec.start();
  }

  // ===== EXAM HUB & BLUEPRINT =====
  function openExamHubForSubject(subjId) {
    $("examClassSelect").value = state.cls;
    populateSubjectSelect($("examSubjectSelect"), subjId || state.activeSubjectId);
    renderExamTypes();
    renderBlueprint();
    showView("examHub");
  }

  function renderExamTypes() {
    const grid = $("examTypeGrid");
    grid.innerHTML = "";
    window.EXAM_PATTERNS.examTypes.forEach(et => {
      const card = document.createElement("button");
      card.className = `exam-type-card focusable ${state.selectedExamType === et.id ? "selected" : ""}`;
      card.innerHTML = `
        <h4>${et.name[state.lang] || et.name.hg}</h4>
        <span>${et.badge}</span>
        <p style="font-size:12px; color:var(--muted); margin-top:2px;">${et.syllabusNote[state.lang] || et.syllabusNote.hg}</p>
      `;
      card.addEventListener("click", () => {
        state.selectedExamType = et.id;
        renderExamTypes();
        renderBlueprint();
      });
      grid.appendChild(card);
    });
  }

  function renderBlueprint() {
    const cls = $("examClassSelect").value;
    const subjId = $("examSubjectSelect").value;
    const subjects = window.SYLLABUS_DATA.getSubjects(cls);
    const subjObj = subjects.find(s => s.id === subjId) || subjects[0];
    const bp = window.EXAM_PATTERNS.getBlueprint(cls, subjObj.name, state.selectedExamType);
    const totalQs = bp.sections.reduce((sum, s) => sum + s.count, 0);

    $("blueprintCard").innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:14px;">
        <div>
          <span class="chip purple">${bp.boardTag}</span>
          <h3 style="font-size:22px; font-weight:900; margin-top:6px;">${bp.title}</h3>
          <p style="font-size:14px; color:var(--muted); margin-top:2px;">
            Total Questions: <strong>${totalQs}</strong> • Theory: <strong>${bp.totalMarks} Marks</strong>${bp.internalMarks ? ` • Practical/Internal: <strong>${bp.internalMarks} Marks</strong>` : ""} • Time: <strong>${bp.durationMin} min</strong>
          </p>
        </div>
        <button class="btn-primary focusable" id="startExamNowBtn" style="font-size:17px; padding:14px 26px;">Start Full Exam (${totalQs} Qs) →</button>
      </div>

      <table class="bp-table">
        <thead>
          <tr><th>Section</th><th>Question Type</th><th>Questions</th><th>Marks Each</th><th>Total</th></tr>
        </thead>
        <tbody>
          ${bp.sections.map(sec => `
            <tr>
              <td><strong>${sec.code}</strong></td>
              <td>${sec.label}<div style="font-size:12px; color:var(--muted);">${sec.desc}</div></td>
              <td><strong>${sec.count}</strong></td>
              <td>${sec.marksEach}</td>
              <td><strong>${sec.total}</strong></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      ${bp.note ? `<div style="font-size:13px; color:var(--muted); background:var(--bg); padding:10px 14px; border-radius:10px;">ℹ️ ${bp.note}</div>` : ""}
    `;

    $("startExamNowBtn").addEventListener("click", () => startExam(cls, subjObj.id, state.selectedExamType));
  }

  // ===== ACTIVE EXAM RUNNER =====
  function startExam(cls, subjId, examType) {
    const paper = window.EXAM_QUESTIONS.generatePaper(cls, subjId, examType);
    if (state.exam && state.exam.timerId) clearInterval(state.exam.timerId);

    state.exam = {
      blueprint: paper.blueprint,
      questions: paper.questions,
      answers: {},
      selfMarks: {},
      showModel: {},
      currentIdx: 0,
      secLeft: paper.blueprint.durationMin * 60,
      timerId: null
    };

    $("runTitle").textContent = paper.blueprint.title;
    updateTimerUI();
    state.exam.timerId = setInterval(() => {
      if (!state.exam) return;
      state.exam.secLeft = Math.max(0, state.exam.secLeft - 1);
      updateTimerUI();
      if (state.exam.secLeft === 0) submitExam();
    }, 1000);

    showView("examRun");
    renderCurrentQuestion();
  }

  function updateTimerUI() {
    const s = state.exam ? state.exam.secLeft : 0;
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    $("examTimer").textContent = h > 0
      ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
      : `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  function renderPalette() {
    const ex = state.exam;
    const grid = $("paletteGrid");
    grid.innerHTML = "";
    let doneCount = 0;

    ex.questions.forEach((q, idx) => {
      const answered = q.kind === "MCQ" ? ex.answers[idx] !== undefined : ex.selfMarks[idx] !== undefined;
      if (answered) doneCount++;
      const b = document.createElement("button");
      b.className = `pal-btn focusable ${idx === ex.currentIdx ? "current" : answered ? "answered" : ""}`;
      b.textContent = q.num;
      b.addEventListener("click", () => { ex.currentIdx = idx; renderCurrentQuestion(); });
      grid.appendChild(b);
    });
    $("paletteProgress").textContent = `${doneCount} / ${ex.questions.length} attempted`;
  }

  function renderCurrentQuestion() {
    const ex = state.exam;
    const idx = ex.currentIdx;
    const q = ex.questions[idx];
    const card = $("questionCard");
    $("runMeta").textContent = `Section ${q.section} (${q.sectionLabel}) • Q${q.num} of ${ex.questions.length}`;

    let bodyHtml = "";
    if (q.kind === "MCQ") {
      const letters = ["A", "B", "C", "D"];
      bodyHtml = `
        <div class="options-grid">
          ${q.opts.map((opt, oi) => `
            <button class="opt-btn focusable ${ex.answers[idx] === oi ? "selected" : ""}" data-opt="${oi}">
              <span class="opt-key">${letters[oi]}</span>
              <span>${opt}</span>
            </button>
          `).join("")}
        </div>
      `;
    } else {
      const shown = !!ex.showModel[idx];
      const selfScore = ex.selfMarks[idx];
      bodyHtml = `
        <div class="subjective-box">
          <div style="font-size:13px; font-weight:800; color:var(--primary); margin-bottom:6px;">DESCRIPTIVE QUESTION (${q.marks} Marks)</div>
          <p style="font-size:14px; color:var(--muted);">Apni notebook mein answer likhein, phir neeche "Show Model Answer" dabakar apna self-score mark karein.</p>
          <div style="margin-top:12px;"><button class="btn-secondary focusable" id="toggleModelBtn">${shown ? "Hide Model Answer" : "👁 Show Model Answer & Rubric"}</button></div>
          ${shown ? `<div style="margin-top:12px; padding:12px; background:#fff; border-radius:10px; border:1px solid var(--border);"><strong>Model Answer:</strong><br/>${q.model}</div>` : ""}
          <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <span style="font-size:13px; font-weight:700;">Self-Score:</span>
            ${[0, Math.ceil(q.marks / 2), q.marks].map(m => `
              <button class="opt-btn focusable ${selfScore === m ? "selected" : ""}" data-self="${m}" style="padding:8px 14px; font-size:14px;">${m} / ${q.marks}</button>
            `).join("")}
          </div>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="q-header">
        <span class="chip purple">Section ${q.section} • ${q.ch}</span>
        <span class="marks-pill">${q.marks} Mark${q.marks > 1 ? "s" : ""}</span>
      </div>
      <div class="q-text">Q${q.num}. ${q.q}</div>
      ${bodyHtml}
      <div style="display:flex; justify-content:space-between; margin-top:8px; gap:10px; flex-wrap:wrap;">
        <button class="btn-secondary focusable" id="prevQBtn" ${idx === 0 ? "disabled style='opacity:0.45'" : ""}>← Previous</button>
        <div style="display:flex; gap:10px;">
          ${idx < ex.questions.length - 1
            ? `<button class="btn-primary focusable" id="nextQBtn">Next Question →</button>`
            : `<button class="btn-primary focusable" id="finishExamBtn">Submit Exam ✓</button>`}
        </div>
      </div>
    `;

    card.querySelectorAll("[data-opt]").forEach(btn => {
      btn.addEventListener("click", () => { ex.answers[idx] = parseInt(btn.dataset.opt, 10); renderCurrentQuestion(); });
    });
    const toggleModel = $("toggleModelBtn");
    if (toggleModel) toggleModel.addEventListener("click", () => { ex.showModel[idx] = !ex.showModel[idx]; renderCurrentQuestion(); });
    card.querySelectorAll("[data-self]").forEach(btn => {
      btn.addEventListener("click", () => { ex.selfMarks[idx] = parseInt(btn.dataset.self, 10); renderCurrentQuestion(); });
    });
    if ($("prevQBtn")) $("prevQBtn").addEventListener("click", () => { if (idx > 0) { ex.currentIdx--; renderCurrentQuestion(); } });
    if ($("nextQBtn")) $("nextQBtn").addEventListener("click", () => { ex.currentIdx++; renderCurrentQuestion(); });
    if ($("finishExamBtn")) $("finishExamBtn").addEventListener("click", submitExam);
    renderPalette();
  }

  function submitExam() {
    if (!state.exam) return;
    if (state.exam.timerId) clearInterval(state.exam.timerId);
    const ex = state.exam;
    let scored = 0, total = 0, mcqCorrect = 0, mcqTotal = 0;

    const reviews = ex.questions.map((q, idx) => {
      total += q.marks;
      if (q.kind === "MCQ") {
        mcqTotal++;
        const userAns = ex.answers[idx];
        const ok = userAns === q.ans;
        if (ok) { scored += q.marks; mcqCorrect++; }
        return {
          cls: ok ? "ok" : "bad",
          html: `<strong>Q${q.num} (${q.ch}) — ${ok ? "✅ Correct" : "❌ Incorrect"} (+${ok ? q.marks : 0}/${q.marks})</strong>
                 <div>${q.q}</div>
                 <div style="font-size:13px; color:var(--muted);">Your Answer: ${userAns !== undefined ? q.opts[userAns] : "Skipped"} • Correct: <strong>${q.opts[q.ans]}</strong></div>
                 <div style="font-size:13px;">💡 ${q.exp}</div>`
        };
      } else {
        const s = ex.selfMarks[idx] || 0;
        scored += s;
        return {
          cls: "subj",
          html: `<strong>Q${q.num} (${q.ch} • Descriptive) — Self Score: ${s}/${q.marks}</strong>
                 <div>${q.q}</div>
                 <div style="font-size:13px; background:var(--bg); padding:8px 12px; border-radius:8px; margin-top:4px;"><strong>Model Answer:</strong> ${q.model}</div>`
        };
      }
    });

    const pct = total > 0 ? Math.round((scored / total) * 100) : 0;
    const g = window.EXAM_PATTERNS.getGrade(pct);

    $("resultContent").innerHTML = `
      <div class="result-hero">
        <div style="display:flex; align-items:center; gap:20px; flex-wrap:wrap;">
          <div class="score-circle"><span>${pct}%</span><small>${scored}/${total}</small></div>
          <div>
            <span class="chip purple">${ex.blueprint.boardTag}</span>
            <h2 style="font-size:26px; font-weight:900; margin-top:6px;">${ex.blueprint.title}</h2>
            <p style="font-size:16px; margin-top:4px;">Grade: <strong style="color:${g.color};">${g.grade} — ${g.label}</strong> • MCQs Correct: <strong>${mcqCorrect}/${mcqTotal}</strong></p>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn-primary focusable" id="retakeExamBtn">↻ Retake Exam</button>
          <button class="btn-secondary focusable" id="backExamHubBtn">← Exam Hub</button>
        </div>
      </div>
      <div class="section-heading"><span>Detailed Paper Review (${ex.questions.length} Questions)</span></div>
      ${reviews.map(r => `<div class="review-item ${r.cls}">${r.html}</div>`).join("")}
    `;

    $("retakeExamBtn").addEventListener("click", () => startExam($("examClassSelect").value, $("examSubjectSelect").value, state.selectedExamType));
    $("backExamHubBtn").addEventListener("click", () => showView("examHub"));
    state.exam = null;
    showView("examResult");
  }

  // ===== D-PAD REMOTE NAVIGATION =====
  document.addEventListener("keydown", e => {
    if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "SELECT") return;
      const items = [...document.querySelectorAll(".view-panel.active .focusable, .tv-header .focusable")]
        .filter(el => el.offsetParent !== null && !el.disabled);
      if (!items.length) return;
      const cur = items.indexOf(document.activeElement);
      let next = cur;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (cur + 1) % items.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (cur - 1 + items.length) % items.length;
      items[next].focus();
      items[next].scrollIntoView({ behavior: "smooth", block: "nearest" });
      e.preventDefault();
    } else if (e.key === "Escape" || e.key === "Backspace") {
      if (document.activeElement?.tagName === "INPUT") return;
      if (state.lastNav === "pwVideos") showView("subject");
      else if (state.lastNav === "subject") showView("home");
    }
  });

  // ===== WIRE EVENTS =====
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const nav = btn.dataset.nav;
      if (nav === "examHub") openExamHubForSubject(state.activeSubjectId);
      else if (nav === "doubt") { initDoubtSession(); showView("doubt"); }
      else showView(nav);
    });
  });

  $("globalClass").addEventListener("change", e => {
    state.cls = e.target.value;
    $("examClassSelect").value = state.cls;
    applyLanguage();
    renderHomeSubjects();
    populateSubjectSelect($("doubtSubject"), state.activeSubjectId);
    populateSubjectSelect($("examSubjectSelect"), state.activeSubjectId);
    if (state.lastNav === "subject") openSubjectView(window.SYLLABUS_DATA.getSubjects(state.cls)[0].id);
    if (state.lastNav === "examHub") renderBlueprint();
  });

  $("globalLang").addEventListener("change", e => {
    state.lang = e.target.value;
    applyLanguage();
    renderHomeSubjects();
    if (state.lastNav === "examHub") { renderExamTypes(); renderBlueprint(); }
  });

  $("heroExamBtn").addEventListener("click", () => openExamHubForSubject(state.activeSubjectId));
  $("heroDoubtBtn").addEventListener("click", () => { initDoubtSession(); showView("doubt"); });
  $("backToHomeBtn").addEventListener("click", () => showView("home"));
  $("backToChaptersBtn").addEventListener("click", () => showView("subject"));
  $("pwAskDoubtBtn").addEventListener("click", () => {
    const ch = state.activeChapter;
    jumpToDoubtWithPrompt(ch ? `Explain ${ch.title} key formulas and numericals` : "Important formulas");
  });
  $("subjExamBtn").addEventListener("click", () => openExamHubForSubject(state.activeSubjectId));
  $("subjDoubtBtn").addEventListener("click", () => { initDoubtSession(); showView("doubt"); });

  $("doubtSendBtn").addEventListener("click", () => sendDoubt());
  $("doubtInput").addEventListener("keydown", e => { if (e.key === "Enter") sendDoubt(); });
  $("doubtMicBtn").addEventListener("click", startVoiceInput);
  $("clearDoubtBtn").addEventListener("click", () => { $("doubtChatLog").innerHTML = ""; initDoubtSession(); });

  $("examClassSelect").addEventListener("change", e => {
    state.cls = e.target.value;
    $("globalClass").value = state.cls;
    populateSubjectSelect($("examSubjectSelect"), state.activeSubjectId);
    renderBlueprint();
  });
  $("examSubjectSelect").addEventListener("change", renderBlueprint);

  $("submitExamBtn").addEventListener("click", submitExam);
  $("exitExamBtn").addEventListener("click", () => {
    if (state.exam && state.exam.timerId) clearInterval(state.exam.timerId);
    state.exam = null;
    showView("examHub");
  });

  applyLanguage();
  renderHomeSubjects();
  initDoubtSession();
})();
