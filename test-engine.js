/* Saraswati TV v2 Engine — Proper Syllabus + 5-Section UPMSP Exam Pattern */
(function () {
  const SYL = window.SARASWATI_SYLLABUS;
  const PATTERNS = window.SARASWATI_EXAM_PATTERNS;
  const QBANK = window.SARASWATI_QUESTIONS;

  const state = {
    lang: "hinglish",
    subject: "physics",
    modeId: "half",
    view: "exam", // "exam" | "syllabus"
    answers: {},
    subjAnswers: {},
    submitted: false,
    remainingSec: 10800,
    timerHandle: null,
    sourceLabel: "Verified UPMSP Syllabus Bank"
  };

  const SECTION_META = {
    A: { marks: "1 Mark each", title: { en: "Section A — Multiple Choice (MCQ)", hinglish: "Section A — MCQ (Bahuvikalpiya)", hi: "खण्ड अ — बहुविकल्पीय प्रश्न (MCQ)" } },
    B: { marks: "1 Mark each", title: { en: "Section B — Very Short Answer", hinglish: "Section B — Ati Laghu (Very Short)", hi: "खण्ड ब — अति लघु उत्तरीय" } },
    C: { marks: "2 Marks each", title: { en: "Section C — Short Answer Type-I", hinglish: "Section C — Laghu Uttariya-I", hi: "खण्ड स — लघु उत्तरीय (प्रथम)" } },
    D: { marks: "3 Marks each", title: { en: "Section D — Short Answer Type-II", hinglish: "Section D — Laghu Uttariya-II", hi: "खण्ड द — लघु उत्तरीय (द्वितीय)" } },
    E: { marks: "5 Marks each", title: { en: "Section E — Long Answer / Derivations", hinglish: "Section E — Dirgh Uttariya & Derivations", hi: "खण्ड य — दीर्घ उत्तरीय एवं निगमन" } }
  };

  const formatTime = (sec) => {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const p = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${p(m)}:${p(s)}` : `${p(m)}:${p(s)}`;
  };

  function startTimer() {
    clearInterval(state.timerHandle);
    const el = document.getElementById("timerVal");
    el.textContent = formatTime(state.remainingSec);
    state.timerHandle = setInterval(() => {
      if (state.submitted) return;
      if (state.remainingSec > 0) {
        state.remainingSec -= 1;
        el.textContent = formatTime(state.remainingSec);
      } else {
        submitExam();
      }
    }, 1000);
  }

  function loadExam(subject, modeId) {
    state.subject = subject || state.subject;
    state.modeId = modeId || state.modeId;
    const pat = PATTERNS.find((p) => p.id === state.modeId) || PATTERNS[2];
    state.remainingSec = pat.durationSec;
    state.answers = {};
    state.subjAnswers = {};
    state.submitted = false;
    state.sourceLabel = "Verified UPMSP Syllabus Bank";
    render();
    startTimer();
  }

  function submitExam() {
    state.submitted = true;
    state.view = "exam";
    clearInterval(state.timerHandle);
    render();
    document.getElementById("examScroll").scrollTo({ top: 0, behavior: "smooth" });
  }

  async function tryAI() {
    const pill = document.getElementById("statusPill");
    if (pill) pill.textContent = "Calling AI Worker...";
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 9000);
    try {
      const subName = SYL[state.subject].name.en;
      const prompt = `Generate 4 UPMSP Class 11 ${subName} MCQs as JSON array ONLY: [{"q":"...","options":["...","...","...","..."],"answer":0,"exp":"..."}]`;
      const res = await fetch(window.SARASWATI_CONFIG.aiWorkerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, message: prompt }),
        signal: ctl.signal
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const raw = await res.json();
      const txt = raw.reply || raw.text || raw.response || JSON.stringify(raw);
      const match = String(txt).match(/\[[\s\S]*\]/);
      if (!match) throw new Error("No JSON");
      const arr = JSON.parse(match[0]);
      if (!Array.isArray(arr) || !arr[0] || !arr[0].options || arr[0].options.length < 4) throw new Error("Invalid shape");
      QBANK[state.subject].A = arr.map((it, i) => ({
        id: "ai_" + state.subject + "_" + i,
        unit: "AI Fresh",
        marks: 1,
        q: { en: it.q, hinglish: it.q, hi: it.q },
        options: it.options.slice(0, 4),
        answer: Number(it.answer) || 0,
        exp: it.exp || ""
      }));
      state.answers = {};
      state.submitted = false;
      state.view = "exam";
      state.sourceLabel = "Live AI Questions Loaded";
      render();
    } catch {
      clearTimeout(timer);
      state.sourceLabel = "AI offline — Showing Verified Bank";
      render();
    }
  }

  function renderSyllabusView(container) {
    const s = SYL[state.subject];
    const card = document.createElement("div");
    card.className = "section-card";
    card.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">UPMSP Class 11 ${s.name[state.lang]} — Official Syllabus Blueprint</h2>
        <span class="section-marks">Theory: ${s.theoryMarks}M ${s.practicalMarks ? "+ Practical: " + s.practicalMarks + "M" : ""}</span>
      </div>
      <p style="margin:0 0 12px 0;font-size:13.5px;color:#5F6475;">${s.note[state.lang]}</p>
      <table class="syllabus-table">
        <thead>
          <tr><th>Part</th><th>Unit</th><th>Topic / Chapter</th><th>Key Sub-topics</th><th class="num">Marks</th></tr>
        </thead>
        <tbody>
          ${s.units.map(u => `<tr><td>${u.part}</td><td>${u.unit}</td><td><strong>${u.title}</strong></td><td>${u.topics}</td><td class="num">${u.marks}</td></tr>`).join("")}
        </tbody>
        <tfoot>
          <tr><th colspan="4">Total Theory Marks</th><th class="num">${s.theoryMarks}</th></tr>
        </tfoot>
      </table>
    `;
    container.appendChild(card);

    const patCard = document.createElement("div");
    patCard.className = "section-card";
    patCard.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">Official 5-Section Question Paper Pattern (Sections A–E)</h2>
        <span class="section-marks">All Exam Modes</span>
      </div>
      <table class="syllabus-table">
        <thead>
          <tr><th>Section</th><th>Question Type</th><th class="num">Marks / Q</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Section A (खण्ड अ)</strong></td><td>Multiple Choice Questions (MCQ — 4 Options)</td><td class="num">1</td></tr>
          <tr><td><strong>Section B (खण्ड ब)</strong></td><td>Very Short Answer (अति लघु उत्तरीय)</td><td class="num">1</td></tr>
          <tr><td><strong>Section C (खण्ड स)</strong></td><td>Short Answer Type-I (लघु उत्तरीय - I)</td><td class="num">2</td></tr>
          <tr><td><strong>Section D (खण्ड द)</strong></td><td>Short Answer Type-II (लघु उत्तरीय - II)</td><td class="num">3</td></tr>
          <tr><td><strong>Section E (खण्ड य)</strong></td><td>Long Answer / Derivations (दीर्घ उत्तरीय)</td><td class="num">5</td></tr>
        </tbody>
      </table>
    `;
    container.appendChild(patCard);
  }

  function render() {
    const pat = PATTERNS.find((p) => p.id === state.modeId) || PATTERNS[2];
    const subData = SYL[state.subject];
    const qSet = QBANK[state.subject];
    const letters = ["A", "B", "C", "D"];

    document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
    document.getElementById("syllabusToggleBtn").classList.toggle("active", state.view === "syllabus");
    document.getElementById("syllabusToggleBtn").textContent = state.view === "syllabus" ? "← Back to Test" : "Syllabus & Pattern";

    // Subjects
    const subRow = document.getElementById("subjectRow");
    subRow.innerHTML = "";
    ["physics", "chemistry", "maths"].forEach((k) => {
      const b = document.createElement("button");
      b.className = "sub-btn" + (state.subject === k ? " active" : "");
      b.textContent = SYL[k].name[state.lang];
      b.onclick = () => loadExam(k, state.modeId);
      subRow.appendChild(b);
    });

    // Mode tabs
    const tabRow = document.getElementById("tabRow");
    tabRow.innerHTML = "";
    PATTERNS.forEach((p) => {
      const b = document.createElement("button");
      b.className = "tab-btn" + (p.id === state.modeId ? " active" : "");
      b.textContent = p.label[state.lang];
      b.onclick = () => { state.view = "exam"; loadExam(state.subject, p.id); };
      tabRow.appendChild(b);
    });

    // Sidebar blueprint mini summary
    document.getElementById("blueprintMini").innerHTML = `
      <strong>${subData.name[state.lang]}</strong><br/>
      Theory: <strong>${subData.theoryMarks}M</strong> ${subData.practicalMarks ? `| Prac: <strong>${subData.practicalMarks}M</strong>` : ""}<br/>
      Pattern: <strong>A–E</strong><br/>
      Units: <strong>${subData.units.length}</strong>
    `;

    // Palette (MCQs)
    const mcqs = qSet.A.slice(0, pat.sections.A);
    const pal = document.getElementById("paletteGrid");
    pal.innerHTML = "";
    mcqs.forEach((q, idx) => {
      const b = document.createElement("button");
      b.className = "palette-btn" + (state.answers[q.id] !== undefined ? " answered" : "");
      b.textContent = idx + 1;
      b.onclick = () => {
        state.view = "exam"; render();
        setTimeout(() => document.getElementById("q-" + q.id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 40);
      };
      pal.appendChild(b);
    });

    // Body
    const scroll = document.getElementById("examScroll");
    scroll.innerHTML = "";

    if (state.view === "syllabus") {
      renderSyllabusView(scroll);
      return;
    }

    if (state.submitted) {
      const right = mcqs.filter((q) => state.answers[q.id] === q.answer).length;
      const ban = document.createElement("div");
      ban.className = "score-banner";
      ban.innerHTML = `<strong>Section A MCQ Score: ${right} / ${mcqs.length} (${Math.round((right / Math.max(1, mcqs.length)) * 100)}%)</strong><span>Scroll below for answer keys & marking points.</span>`;
      scroll.appendChild(ban);
    }

    const meta = document.createElement("div");
    meta.className = "paper-meta";
    meta.innerHTML = `<div><strong>${subData.name[state.lang]}</strong> • ${pat.patternText[state.lang]}</div><span id="statusPill" class="status-pill">${state.sourceLabel}</span>`;
    scroll.appendChild(meta);

    // Render Sections A to E
    ["A", "B", "C", "D", "E"].forEach((secKey) => {
      const count = pat.sections[secKey];
      if (!count) return;
      const list = (qSet[secKey] || []).slice(0, count);
      if (!list.length) return;

      const card = document.createElement("div");
      card.className = "section-card";
      card.innerHTML = `<div class="section-header"><h2 class="section-title">${SECTION_META[secKey].title[state.lang]}</h2><span class="section-marks">${list.length} Q • ${SECTION_META[secKey].marks}</span></div>`;

      list.forEach((q, idx) => {
        const qb = document.createElement("div");
        qb.className = "q-block";
        qb.id = "q-" + q.id;
        qb.innerHTML = `<div class="q-head"><span>${secKey}${idx + 1}. ${q.q[state.lang]} <small style="color:#5F6475;">(${q.unit})</small></span><span class="marks-badge">${q.marks}M</span></div>`;

        if (secKey === "A") {
          const grid = document.createElement("div");
          grid.className = "opts-grid";
          q.options.forEach((optText, oIdx) => {
            const ob = document.createElement("button");
            let cls = "opt-btn";
            if (state.submitted) {
              if (oIdx === q.answer) cls += " correct";
              else if (state.answers[q.id] === oIdx) cls += " wrong";
            } else if (state.answers[q.id] === oIdx) cls += " selected";
            ob.className = cls;
            ob.innerHTML = `<span class="opt-key">${letters[oIdx]}</span><span>${optText}</span>`;
            ob.onclick = () => { if (!state.submitted) { state.answers[q.id] = oIdx; render(); } };
            grid.appendChild(ob);
          });
          qb.appendChild(grid);
          if (state.submitted) {
            qb.insertAdjacentHTML("beforeend", `<div class="answer-hint"><strong>Answer:</strong> ${letters[q.answer]} — ${q.exp}</div>`);
          }
        } else {
          const ta = document.createElement("textarea");
          ta.className = "subj-textarea";
          ta.placeholder = "Write your steps / derivation here...";
          ta.value = state.subjAnswers[q.id] || "";
          ta.oninput = (e) => { state.subjAnswers[q.id] = e.target.value; };
          qb.appendChild(ta);
          if (state.submitted) {
            qb.insertAdjacentHTML("beforeend", `<div class="answer-hint"><strong>Model Points:</strong> ${q.ans}</div>`);
          }
        }
        card.appendChild(qb);
      });
      scroll.appendChild(card);
    });
  }

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => { state.lang = b.dataset.lang; render(); }));
  document.getElementById("syllabusToggleBtn").addEventListener("click", () => { state.view = state.view === "syllabus" ? "exam" : "syllabus"; render(); });
  document.getElementById("submitBtn").addEventListener("click", submitExam);
  document.getElementById("resetBtn").addEventListener("click", () => loadExam(state.subject, state.modeId));
  document.getElementById("aiBtn").addEventListener("click", tryAI);

  document.addEventListener("keydown", (e) => {
    if (["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) {
      if (document.activeElement?.tagName === "TEXTAREA") return;
      const items = Array.from(document.querySelectorAll("button, textarea")).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const idx = items.indexOf(document.activeElement);
      const step = (e.key === "ArrowDown" || e.key === "ArrowRight") ? 1 : -1;
      e.preventDefault();
      const next = items[(idx + step + items.length) % items.length];
      next?.focus();
      next?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  loadExam("physics", "half");
})();
