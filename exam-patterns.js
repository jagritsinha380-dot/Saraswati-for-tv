/**
 * Saraswati for TV — Verified Exam Patterns (Classes 6 to 12)
 * Covers Unit Test, Half-Yearly, Pre-Board, Annual, and Board exams.
 * Aligned with UPMSP (UP Board) & NCERT/CBSE structures.
 */
window.EXAM_PATTERNS = {
  // Class group helper
  getGroup(cls) {
    const n = parseInt(cls, 10);
    if (n <= 8) return "6-8";
    if (n <= 10) return "9-10";
    return "11-12";
  },

  examTypes: [
    {
      id: "unit_test",
      name: { hi: "यूनिट टेस्ट (Unit Test)", en: "Unit Test (Periodic Assessment)", hg: "Unit Test (UT)" },
      short: "UT",
      badge: "20 Marks • 45 Min",
      durationMin: 45,
      syllabusNote: {
        hg: "Recent 2–3 chapters ka quick syllabus test (Periodic Test format)",
        hi: "हाल के 2–3 अध्यायों का संक्षिप्त पाठ्यक्रम परीक्षण",
        en: "Focused test covering 2–3 recent chapters"
      }
    },
    {
      id: "half_yearly",
      name: { hi: "अर्धवार्षिक परीक्षा (Half-Yearly)", en: "Half-Yearly Examination", hg: "Half-Yearly (अर्धवार्षिक)" },
      short: "HY",
      badge: "70/80 Marks • 3 Hrs",
      durationMin: 180,
      syllabusNote: {
        hg: "First half (50%–60%) syllabus complete coverage",
        hi: "प्रथम अर्धांश (50%–60%) पाठ्यक्रम पर आधारित",
        en: "Covers first 50%–60% of the academic syllabus"
      }
    },
    {
      id: "pre_board",
      name: { hi: "प्री-बोर्ड परीक्षा (Pre-Board)", en: "Pre-Board Examination", hg: "Pre-Board (प्री-बोर्ड)" },
      short: "PB",
      badge: "70/80/100 Marks • 3h 15m",
      durationMin: 195,
      syllabusNote: {
        hg: "100% syllabus — Exact Board Blueprint rehearsal (15 min reading time)",
        hi: "100% पाठ्यक्रम — बोर्ड पैटर्न के अनुसार पूर्ण अभ्यास",
        en: "100% syllabus following exact Board exam blueprint"
      }
    },
    {
      id: "annual",
      name: { hi: "वार्षिक परीक्षा (Annual Exam)", en: "Annual Examination", hg: "Annual (वार्षिक)" },
      short: "AN",
      badge: "70/80/100 Marks • 3h 15m",
      durationMin: 195,
      syllabusNote: {
        hg: "Class 6 (10% T1+T2), Class 7 (20% T1+T2), Class 8 (30% T1+T2), Class 9 & 11 (100%)",
        hi: "कक्षा 6 (10% T1+T2), कक्षा 7 (20% T1+T2), कक्षा 8 (30% T1+T2), 9 एवं 11 (100%)",
        en: "Full annual assessment (cumulative T1 weightage for 6–8; 100% for 9 & 11)"
      }
    },
    {
      id: "board",
      name: { hi: "बोर्ड परीक्षा (Board Exam)", en: "Board Examination (UPMSP/CBSE)", hg: "Board Exam (बोर्ड)" },
      short: "BD",
      badge: "70T+30P / 100 Marks • 3h 15m",
      durationMin: 195,
      syllabusNote: {
        hg: "100% Full Board Syllabus • Official Sections A–E • 33% Passing",
        hi: "100% पूर्ण बोर्ड पाठ्यक्रम • खंड A–E • उत्तीर्णांक 33%",
        en: "Official Board blueprint (Class 10 & 12) with 33% passing threshold"
      }
    }
  ],

  /**
   * Returns exact blueprint for class + subject + examType
   */
  getBlueprint(cls, subject, examType) {
    const n = parseInt(cls, 10);
    const subj = (subject || "").toLowerCase();
    const isPractical =
      subj.includes("physics") ||
      subj.includes("chem") ||
      subj.includes("bio") ||
      subj.includes("science") && !subj.includes("social");

    // Unit Test Blueprint (Classes 6–12)
    if (examType === "unit_test") {
      return {
        title: `Class ${n} ${subject} — Unit Test (Periodic Assessment)`,
        boardTag: n >= 9 ? "UPMSP / NCERT Pattern" : "NCERT / CBSE Pattern",
        totalMarks: 20,
        internalMarks: 0,
        durationMin: 45,
        passingPct: 33,
        sections: [
          { code: "A", type: "MCQ", label: "बहुविकल्पीय (MCQs)", count: 8, marksEach: 1, total: 8, desc: "8 objective questions (1 mark each)" },
          { code: "B", type: "VSA", label: "अति लघु उत्तरीय (Very Short)", count: 3, marksEach: 2, total: 6, desc: "3 concise questions (2 marks each)" },
          { code: "C", type: "SA", label: "लघु उत्तरीय (Short Answer)", count: 2, marksEach: 3, total: 6, desc: "2 concept/numerical questions (3 marks each)" }
        ]
      };
    }

    // Classes 6–8 (CBSE/NCERT Uniform Pattern: 80 Written + 20 Internal)
    if (n <= 8) {
      return {
        title: `Class ${n} ${subject} — ${examType === "half_yearly" ? "Half-Yearly" : "Annual"} Exam`,
        boardTag: "NCERT / CBSE Uniform Pattern (80+20)",
        totalMarks: 80,
        internalMarks: 20,
        durationMin: 180,
        passingPct: 33,
        sections: [
          { code: "A", type: "MCQ", label: "बहुविकल्पीय / Objective (MCQs)", count: 10, marksEach: 1, total: 10, desc: "Recall, assertion & concept MCQs" },
          { code: "B", type: "VSA", label: "अति लघु उत्तरीय (Fill / VSA)", count: 6, marksEach: 1, total: 6, desc: "Direct factual / one-line answers" },
          { code: "C", type: "SA1", label: "लघु उत्तरीय - I (Short Answer I)", count: 6, marksEach: 2, total: 12, desc: "Brief explanation (2–3 sentences)" },
          { code: "D", type: "SA2", label: "लघु उत्तरीय - II (Short Answer II)", count: 4, marksEach: 3, total: 12, desc: "Paragraph / numerical steps" },
          { code: "E", type: "LA", label: "दीर्घ उत्तरीय (Long / Diagram)", count: 2, marksEach: 5, total: 10, desc: "Detailed answer with examples/diagrams" }
        ],
        note: `Internal Assessment: 20 Marks (Periodic Tests + Notebook + Subject Enrichment).${
          examType === "annual"
            ? n === 6
              ? " Annual includes 10% of Term-1 + full Term-2."
              : n === 7
                ? " Annual includes 20% of Term-1 + full Term-2."
                : " Annual includes 30% of Term-1 + full Term-2."
            : ""
        }`
      };
    }

    // Classes 9–10 (UPMSP Pattern: 70 Written [20 MCQ + 50 Descriptive] + 30 Internal/Practical)
    if (n <= 10) {
      return {
        title: `Class ${n} ${subject} — ${
          examType === "board"
            ? "Board Exam"
            : examType === "pre_board"
              ? "Pre-Board Exam"
              : examType === "half_yearly"
                ? "Half-Yearly Exam"
                : "Annual Exam"
        }`,
        boardTag: "UPMSP Board Pattern (70 Theory + 30 Internal)",
        totalMarks: 70,
        internalMarks: 30,
        durationMin: 195,
        passingPct: 33,
        sections: [
          { code: "A", type: "MCQ", label: "खंड अ: बहुविकल्पीय (OMR MCQs)", count: 20, marksEach: 1, total: 20, desc: "20 objective MCQs (1 mark each, no negative marking)" },
          { code: "B", type: "VSA", label: "खंड ब: लघु उत्तरीय (Short Answer)", count: 4, marksEach: 4, total: 16, desc: "4 short answer / numerical questions" },
          { code: "C", type: "SA", label: "खंड स: विस्तृत / समीकरण (Long-I)", count: 4, marksEach: 4, total: 16, desc: "4 reasoning / diagram / map / proof questions" },
          { code: "D", type: "LA", label: "खंड द: दीर्घ उत्तरीय (Long-II)", count: 3, marksEach: 6, total: 18, desc: "3 detailed questions with internal choice (OR)" }
        ],
        note: "15 minutes extra reading time. Total 100 Marks (70 Theory + 30 Internal Assessment/Practical). Minimum 33% to pass."
      };
    }

    // Classes 11–12 Practical Subjects (Physics / Chemistry / Biology: 70T + 30P)
    if (isPractical) {
      return {
        title: `Class ${n} ${subject} — ${
          examType === "board"
            ? "Board Exam"
            : examType === "pre_board"
              ? "Pre-Board Exam"
              : examType === "half_yearly"
                ? "Half-Yearly Exam"
                : "Annual Exam"
        }`,
        boardTag: "UPMSP Intermediate Pattern (70 Theory + 30 Practical)",
        totalMarks: 70,
        internalMarks: 30,
        durationMin: 195,
        passingPct: 33,
        sections: [
          { code: "A", type: "MCQ", label: "खंड A: बहुविकल्पीय (MCQs)", count: 12, marksEach: 1, total: 12, desc: "Conceptual & formula-based objective questions" },
          { code: "B", type: "VSA", label: "खंड B: अति लघु उत्तरीय (Very Short)", count: 6, marksEach: 1, total: 6, desc: "1-mark definitions, SI units, dimensions, laws" },
          { code: "C", type: "SA1", label: "खंड C: लघु उत्तरीय - I (Short-I)", count: 4, marksEach: 2, total: 8, desc: "2-mark numericals & short explanations" },
          { code: "D", type: "SA2", label: "खंड D: लघु उत्तरीय - II (Short-II)", count: 8, marksEach: 3, total: 24, desc: "3-mark derivations, diagrams & reactions" },
          { code: "E", type: "LA", label: "खंड E: दीर्घ उत्तरीय (Long / Derivations)", count: 4, marksEach: 5, total: 20, desc: "5-mark full derivations with internal choice (OR)" }
        ],
        note: "Official 5-Section Pattern (A–E). Practical: 30 Marks (min 10 to pass). No negative marking."
      };
    }

    // Classes 11–12 Non-Practical Subjects (Maths, English, Hindi: 100 Theory)
    return {
      title: `Class ${n} ${subject} — ${
        examType === "board"
          ? "Board Exam"
          : examType === "pre_board"
            ? "Pre-Board Exam"
            : examType === "half_yearly"
              ? "Half-Yearly Exam"
              : "Annual Exam"
      }`,
      boardTag: "UPMSP Intermediate Pattern (100 Marks Theory)",
      totalMarks: 100,
      internalMarks: 0,
      durationMin: 195,
      passingPct: 33,
      sections: [
        { code: "A", type: "MCQ", label: "खंड A: बहुविकल्पीय (MCQs)", count: 15, marksEach: 1, total: 15, desc: "Quick objective & identity-based MCQs" },
        { code: "B", type: "VSA", label: "खंड B: अति लघु उत्तरीय (Very Short)", count: 5, marksEach: 2, total: 10, desc: "2-mark direct problems" },
        { code: "C", type: "SA1", label: "खंड C: लघु उत्तरीय - I (Short-I)", count: 5, marksEach: 5, total: 25, desc: "5-mark step-by-step solutions" },
        { code: "D", type: "SA2", label: "खंड D: लघु उत्तरीय - II (Short-II)", count: 3, marksEach: 8, total: 24, desc: "8-mark theorems, graphs & applications" },
        { code: "E", type: "LA", label: "खंड E: दीर्घ उत्तरीय (Long Answer)", count: 3, marksEach: 8, total: 24, desc: "8-mark detailed proofs & essays (internal choice)" }
      ],
      note: "100 Marks Written Theory (3 hrs 15 min including 15 min reading time). Minimum 33% to pass."
    };
  },

  /**
   * Grade calculator (UPMSP / CBSE compatible)
   */
  getGrade(pct) {
    if (pct >= 91) return { grade: "A1", label: "Outstanding (उत्कृष्ट)", color: "#15803d" };
    if (pct >= 81) return { grade: "A2", label: "Excellent (अति उत्तम)", color: "#16a34a" };
    if (pct >= 71) return { grade: "B1", label: "Very Good (बहुत अच्छा)", color: "#2563eb" };
    if (pct >= 61) return { grade: "B2", label: "Good (अच्छा)", color: "#4f46e5" };
    if (pct >= 51) return { grade: "C1", label: "Above Average", color: "#d97706" };
    if (pct >= 33) return { grade: "D", label: "Pass (उत्तीर्ण)", color: "#ea580c" };
    return { grade: "E", label: "Needs Practice (और अभ्यास करें)", color: "#dc2626" };
  }
};
