/**
 * Saraswati for TV — Fixed Doubt Session Engine
 * 1. Connects to Cloudflare Worker /ai proxy with multi-schema parsing.
 * 2. Formats math nicely (no broken raw LaTeX like $5.43\text{ cm}$).
 * 3. Built-in Smart Offline Doubt Solver guarantees answers even if offline/API busy.
 * 4. Supports TV Voice Input via Web Speech API (hi-IN / en-IN).
 */
window.DOUBT_SOLVER = {
  history: [],

  // Clean raw LaTeX / Markdown into readable TV text
  formatMath(raw) {
    if (!raw) return "";
    return String(raw)
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1 / $2)")
      .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
      .replace(/\\times/g, "×")
      .replace(/\\cdot/g, "·")
      .replace(/\\pm/g, "±")
      .replace(/\\Delta/g, "Δ")
      .replace(/\\theta/g, "θ")
      .replace(/\\pi/g, "π")
      .replace(/\\lambda/g, "λ")
      .replace(/\\omega/g, "ω")
      .replace(/\\alpha/g, "α")
      .replace(/\\beta/g, "β")
      .replace(/\\rightarrow|\\to/g, "→")
      .replace(/\^2\b/g, "²")
      .replace(/\^3\b/g, "³")
      .replace(/\$\$/g, "")
      .replace(/\$/g, "")
      .trim();
  },

  // Quick curated offline answers for guaranteed instant help
  knowledgeBase: [
    {
      keys: ["newton", "न्यूटन", "law of motion", "गति का नियम", "f=ma", "inertia", "जड़त्व"],
      answer:
        "📌 Newton's Three Laws of Motion (न्यूटन के गति के नियम):\n" +
        "1. First Law (जड़त्व का नियम): कोई वस्तु तब तक स्थिर या एकसमान गति में रहती है जब तक उस पर कोई बाह्य बल न लगे।\n" +
        "2. Second Law: संवेग परिवर्तन की दर लगाए गए बल के अनुक्रमानुपाती होती है → F = m × a (Unit: Newton, N).\n" +
        "3. Third Law (क्रिया-प्रतिक्रिया): प्रत्येक क्रिया की बराबर और विपरीत प्रतिक्रिया होती है (F₁₂ = -F₂₁).\n\n" +
        "💡 Exam Tip: 3-mark derivation में F = dp/dt = m(dv/dt) = ma ज़रूर लिखें।"
    },
    {
      keys: ["ohm", "ओम", "v=ir", "resistance", "प्रतिरोध", "electricity", "विद्युत"],
      answer:
        "📌 Ohm's Law (ओम का नियम):\n" +
        "स्थिर ताप पर किसी चालक के सिरों के बीच विभवांतर (V) उसमें बहने वाली धारा (I) के अनुक्रमानुपाती होता है।\n" +
        "Formula: V = I × R   |   R = V / I   (SI Unit: Ohm, Ω)\n\n" +
        "• Series: R_eq = R₁ + R₂ + R₃\n" +
        "• Parallel: 1/R_eq = 1/R₁ + 1/R₂ + 1/R₃\n" +
        "• Power: P = V×I = I²R = V²/R"
    },
    {
      keys: ["projectile", "प्रक्षेप्य", "range", "max height", "flight time"],
      answer:
        "📌 Projectile Motion (प्रक्षेप्य गति) Key Formulas:\n" +
        "• Time of Flight (उड्डयन काल): T = (2u sinθ) / g\n" +
        "• Maximum Height (अधिकतम ऊँचाई): H = (u² sin²θ) / (2g)\n" +
        "• Horizontal Range (क्षैतिज परास): R = (u² sin 2θ) / g\n" +
        "• Max Range तब मिलती है जब θ = 45° हो → R_max = u² / g\n" +
        "• पथ (Trajectory) हमेशा Parabolic (परवलयाकार) होता है।"
    },
    {
      keys: ["bernoulli", "बर्नौली", "fluid", "तरल", "pressure"],
      answer:
        "📌 Bernoulli's Theorem (बर्नौली प्रमेय):\n" +
        "किसी आदर्श तरल के धारारेखीय प्रवाह में प्रत्येक बिंदु पर दाब ऊर्जा, गतिज ऊर्जा और स्थितिज ऊर्जा का योग स्थिर रहता है।\n" +
        "Formula: P + ½ρv² + ρgh = Constant\n\n" +
        "Applications: हवाई जहाज के पंख (lift), स्प्रेयर/एटोमाइजर, तेज़ आँधी में टिन की छत उड़ना।"
    },
    {
      keys: ["carnot", "कार्नो", "thermodynamics", "ऊष्मागतिकी", "efficiency", "दक्षता"],
      answer:
        "📌 Thermodynamics & Carnot Engine:\n" +
        "• First Law: ΔQ = ΔU + ΔW (ऊर्जा संरक्षण का सिद्धांत)\n" +
        "• Carnot Engine Efficiency: η = 1 - (T₂ / T₁)  [जहाँ T₁ = Source, T₂ = Sink, दोनों Kelvin में!]\n" +
        "• Isothermal Process: ΔT = 0 ⇒ ΔU = 0 ⇒ ΔQ = ΔW\n" +
        "• Adiabatic Process: ΔQ = 0 ⇒ PV^γ = Constant"
    },
    {
      keys: ["mole", "मोल", "avogadro", "molarity", "मोलरता", "molality", "मोललता"],
      answer:
        "📌 Mole Concept & Concentration:\n" +
        "• Moles (n) = Given Mass / Molar Mass = N / N_A   (N_A = 6.022 × 10²³)\n" +
        "• Molarity (M) = Moles of solute / Volume of solution (Litres)  [ताप पर निर्भर]\n" +
        "• Molality (m) = Moles of solute / Mass of solvent (kg)  [ताप से स्वतंत्र]"
    },
    {
      keys: ["quadratic", "द्विघात", "discriminant", "विविक्तकर", "roots", "मूल"],
      answer:
        "📌 Quadratic Equation (ax² + bx + c = 0):\n" +
        "• Roots Formula: x = (-b ± √(b² - 4ac)) / (2a)\n" +
        "• Discriminant: D = b² - 4ac\n" +
        "  – D > 0: दो अलग वास्तविक मूल (Real & Distinct)\n" +
        "  – D = 0: दो बराबर वास्तविक मूल (Real & Equal)\n" +
        "  – D < 0: कोई वास्तविक मूल नहीं (Imaginary / Complex)"
    },
    {
      keys: ["photosynthesis", "प्रकाश संश्लेषण", "chlorophyll", "क्लोरोफिल"],
      answer:
        "📌 Photosynthesis (प्रकाश संश्लेषण):\n" +
        "हरे पौधे सूर्य के प्रकाश और क्लोरोफिल की उपस्थिति में CO₂ और जल (H₂O) से ग्लूकोज और ऑक्सीजन बनाते हैं।\n" +
        "Equation: 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O\n" +
        "Light Reaction: Thylakoid (Grana) में | Dark Reaction (Calvin Cycle): Stroma में।"
    },
    {
      keys: ["trigonometry", "त्रिकोणमिति", "sin", "cos", "tan", "identity"],
      answer:
        "📌 Important Trigonometric Identities:\n" +
        "• sin²θ + cos²θ = 1\n" +
        "• 1 + tan²θ = sec²θ\n" +
        "• 1 + cot²θ = cosec²θ\n" +
        "• sin 2θ = 2 sinθ cosθ\n" +
        "• cos 2θ = cos²θ - sin²θ = 1 - 2sin²θ = 2cos²θ - 1\n" +
        "• sin(A±B) = sinA cosB ± cosA sinB"
    },
    {
      keys: ["gravitation", "गुरुत्वाकर्षण", "kepler", "escape", "पलायन वेग"],
      answer:
        "📌 Gravitation (गुरुत्वाकर्षण) Quick Revision:\n" +
        "• Universal Law: F = G (m₁ m₂) / r²   (G = 6.67 × 10⁻¹¹ N·m²/kg²)\n" +
        "• Acceleration due to gravity: g = GM / R² ≈ 9.8 m/s²\n" +
        "• Escape Velocity: v_e = √(2gR) ≈ 11.2 km/s (पृथ्वी के लिए)\n" +
        "• Orbital Velocity: v_o = √(gR) ≈ 7.9 km/s"
    },
    {
      keys: ["shm", "simple harmonic", "दोलन", "pendulum", "लोलक"],
      answer:
        "📌 Simple Harmonic Motion (सरल आवर्त गति):\n" +
        "• Restoring Force: F = -kx  |  Acceleration: a = -ω²x\n" +
        "• Simple Pendulum Time Period: T = 2π √(L / g)\n" +
        "• Spring Time Period: T = 2π √(m / k)\n" +
        "• Total Energy: E = ½ m ω² A² (Constant)"
    },
    {
      keys: ["vsepr", "hybridization", "संकरण", "bonding", "आबंधन"],
      answer:
        "📌 Hybridization & Shapes (VSEPR):\n" +
        "• sp → Linear (180°), e.g., BeCl₂, CO₂\n" +
        "• sp² → Trigonal Planar (120°), e.g., BF₃\n" +
        "• sp³ → Tetrahedral (109.5°), e.g., CH₄\n" +
        "• H₂O: Bent (104.5°, 2 lone pairs) | NH₃: Pyramidal (107°, 1 lone pair)"
    }
  ],

  offlineSolve(question, subject, cls) {
    const q = question.toLowerCase();
    for (const item of this.knowledgeBase) {
      if (item.keys.some(k => q.includes(k))) {
        return {
          text: item.answer,
          badge: `Smart Offline Solver • Class ${cls} ${subject}`
        };
      }
    }

    return {
      text:
        `🧠 Quick Study Approach for: "${question}"\n\n` +
        `1. सबसे पहले question में दिए गए **Given values** और **To Find** को SI units में लिखें।\n` +
        `2. Class ${cls} ${subject} का संबंधित मूल सूत्र (formula) या नियम (law/definition) याद करें।\n` +
        `3. Step-by-step substitution करके final answer unit सहित लिखें।\n\n` +
        `💡 Tip: अभी लाइव AI सर्वर से कनेक्शन उपलब्ध नहीं हुआ, इसलिए ऊपर का Smart Offline Guide दिखाया गया है। Internet/Worker कनेक्ट होते ही यही बॉक्स पूरा AI समाधान देगा।`,
      badge: `Smart Offline Assistant • Class ${cls} ${subject}`
    };
  },

  async ask(question, { classLevel, subject, language }) {
    const cleanQ = (question || "").trim();
    if (!cleanQ) return null;

    // 1. Try Cloudflare Worker AI proxy first
    const prompt = `You are Saraswati AI Guru for Indian Class ${classLevel} (${subject}). Answer clearly in ${
      language === "hi" ? "Hindi" : language === "en" ? "English" : "simple Hinglish (Hindi + English)"
    } without raw LaTeX delimiters (use plain Unicode like ×, ², √, Δ, →). Keep steps numbered and exam-focused.\n\nStudent Doubt: ${cleanQ}`;

    const apiRes = await window.SARASWATI_API.askAI(prompt, {
      classLevel,
      subject,
      language,
      mode: "doubt"
    });

    if (apiRes.ok) {
      return {
        text: this.formatMath(apiRes.text),
        badge: "Saraswati Live AI Guru ✓"
      };
    }

    // 2. Seamless fallback to Smart Offline Solver so Doubt Session NEVER breaks
    return this.offlineSolve(cleanQ, subject, classLevel);
  },

  quickDoubts: [
    "Newton ke teenon laws of motion samjhao",
    "Projectile motion ka range aur max height formula",
    "Bernoulli's theorem kya hai aur uses",
    "Ohm's law aur series/parallel resistance formula",
    "Mole concept: Molarity aur Molality mein difference",
    "Quadratic equation ka discriminant aur roots nature",
    "Simple pendulum ka time period formula",
    "Carnot engine efficiency formula"
  ]
};
