/**
 * Saraswati for TV — Comprehensive Full-Syllabus Question Bank (Classes 6–12)
 * Lots of real MCQs + VSA + SA + Long/Derivation questions with Model Answers.
 */
window.EXAM_QUESTIONS = {
  // ===== CLASS 11 & 12 PHYSICS MCQs (20+ real questions) =====
  mcq: {
    physics: [
      { ch: "Physical World & Measurement", q: "Which of the following is the dimensional formula for Force?", opts: ["[MLT⁻²]", "[ML²T⁻²]", "[MLT⁻¹]", "[ML⁻¹T⁻²]"], ans: 0, exp: "F = m × a = [M] × [LT⁻²] = [MLT⁻²]." },
      { ch: "Physical World & Measurement", q: "The number of significant figures in 0.00540 is:", opts: ["2", "3", "4", "5"], ans: 1, exp: "Leading zeros are not significant; trailing zero after decimal is significant → 5, 4, 0 (3)." },
      { ch: "Kinematics", q: "The slope of a velocity–time (v-t) graph represents:", opts: ["Displacement", "Distance", "Acceleration", "Momentum"], ans: 2, exp: "dv/dt = acceleration." },
      { ch: "Motion in a Plane", q: "For maximum horizontal range in projectile motion, the angle of projection θ should be:", opts: ["30°", "45°", "60°", "90°"], ans: 1, exp: "R = u² sin(2θ)/g is maximum when sin(2θ)=1 ⇒ 2θ=90° ⇒ θ=45°." },
      { ch: "Motion in a Plane", q: "Which quantity remains constant during projectile motion (neglecting air resistance)?", opts: ["Vertical velocity", "Horizontal velocity", "Kinetic energy", "Momentum"], ans: 1, exp: "There is no horizontal acceleration (a_x = 0), so u cosθ stays constant." },
      { ch: "Laws of Motion", q: "Rocket propulsion is based on the conservation of:", opts: ["Mass", "Energy", "Linear Momentum", "Angular Momentum"], ans: 2, exp: "Exhaust gases push backward; rocket moves forward conserving total linear momentum." },
      { ch: "Laws of Motion", q: "The SI unit of impulse is equivalent to the unit of:", opts: ["Force", "Energy", "Linear Momentum", "Power"], ans: 2, exp: "Impulse = F × Δt = Δp (kg·m/s)." },
      { ch: "Work, Energy & Power", q: "1 Kilowatt-hour (kWh) is equal to:", opts: ["3.6 × 10⁵ J", "3.6 × 10⁶ J", "3.6 × 10⁴ J", "3.6 × 10³ J"], ans: 1, exp: "1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ Joules." },
      { ch: "Work, Energy & Power", q: "In an elastic collision, which quantities are conserved?", opts: ["Only Momentum", "Only Kinetic Energy", "Both Momentum & Kinetic Energy", "Neither"], ans: 2, exp: "Both linear momentum and kinetic energy are conserved." },
      { ch: "Rotational Motion", q: "Moment of inertia of a solid sphere of mass M and radius R about its diameter is:", opts: ["(2/5)MR²", "(2/3)MR²", "(1/2)MR²", "MR²"], ans: 0, exp: "Standard formula for solid sphere about diameter: I = (2/5)MR²." },
      { ch: "Rotational Motion", q: "Rate of change of angular momentum is equal to:", opts: ["Force", "Torque", "Impulse", "Power"], ans: 1, exp: "τ = dL / dt." },
      { ch: "Gravitation", q: "The escape velocity from Earth's surface is approximately:", opts: ["7.9 km/s", "9.8 km/s", "11.2 km/s", "15.0 km/s"], ans: 2, exp: "v_e = √(2gR) ≈ 11.2 km/s." },
      { ch: "Gravitation", q: "Kepler's second law (law of areas) is a consequence of conservation of:", opts: ["Energy", "Linear Momentum", "Angular Momentum", "Mass"], ans: 2, exp: "dA/dt = L / (2m) = constant." },
      { ch: "Properties of Solids", q: "The SI unit of Young's modulus is:", opts: ["N/m", "N/m² (Pascal)", "N·m", "Dimensionless"], ans: 1, exp: "Y = Stress / Strain = Force/Area → N/m²." },
      { ch: "Properties of Fluids", q: "Bernoulli's theorem is based on conservation of:", opts: ["Mass", "Momentum", "Energy", "Angular Momentum"], ans: 2, exp: "P + ½ρv² + ρgh = constant represents energy per unit volume." },
      { ch: "Thermodynamics", q: "In an isothermal process of an ideal gas, which quantity remains zero?", opts: ["Work done (ΔW)", "Heat supplied (ΔQ)", "Change in internal energy (ΔU)", "Pressure"], ans: 2, exp: "T is constant ⇒ ΔT = 0 ⇒ ΔU = nC_vΔT = 0." },
      { ch: "Thermodynamics", q: "Efficiency of a Carnot engine working between 500 K and 300 K is:", opts: ["20%", "40%", "60%", "80%"], ans: 1, exp: "η = (1 - 300/500) × 100 = 40%." },
      { ch: "Kinetic Theory", q: "Number of degrees of freedom for a monoatomic ideal gas is:", opts: ["2", "3", "5", "6"], ans: 1, exp: "Only 3 translational degrees of freedom (x, y, z)." },
      { ch: "Oscillations", q: "If the length of a simple pendulum is made 4 times, its time period becomes:", opts: ["Half", "Same", "Double", "Four times"], ans: 2, exp: "T ∝ √L, so √4 = 2 times." },
      { ch: "Waves", q: "Sound waves in air are:", opts: ["Transverse", "Longitudinal", "Electromagnetic", "Polarized"], ans: 1, exp: "Air particles oscillate parallel to the direction of propagation." },
      { ch: "Current Electricity", q: "Kirchhoff's first law (Junction Rule) expresses conservation of:", opts: ["Energy", "Charge", "Momentum", "Voltage"], ans: 1, exp: "Total current entering a junction equals total leaving it." },
      { ch: "Optics", q: "The focal length of a plane mirror is:", opts: ["Zero", "Infinity", "1 m", "-1 m"], ans: 1, exp: "A plane mirror has infinite radius of curvature." }
    ],

    chemistry: [
      { ch: "Mole Concept", q: "The number of moles in 44 g of CO₂ (molar mass 44 g/mol) is:", opts: ["0.5", "1.0", "2.0", "4.0"], ans: 1, exp: "n = 44 / 44 = 1 mol." },
      { ch: "Mole Concept", q: "Which concentration term is independent of temperature?", opts: ["Molarity", "Normality", "Molality", "Formality"], ans: 2, exp: "Molality depends on mass of solvent (kg), not volume." },
      { ch: "Structure of Atom", q: "The shape of a p-orbital is:", opts: ["Spherical", "Dumbbell", "Double Dumbbell", "Linear"], ans: 1, exp: "s is spherical, p is dumbbell, d is double dumbbell." },
      { ch: "Structure of Atom", q: "Maximum number of electrons that can occupy a shell with principal quantum number n is:", opts: ["n²", "2n²", "2n", "4n+2"], ans: 1, exp: "Shell capacity = 2n² (e.g., n=2 holds 8 electrons)." },
      { ch: "Periodicity", q: "Which element has the highest electronegativity in the periodic table?", opts: ["Oxygen", "Nitrogen", "Fluorine", "Chlorine"], ans: 2, exp: "Fluorine (EN ≈ 4.0 on Pauling scale) is most electronegative." },
      { ch: "Chemical Bonding", q: "The hybridization of Carbon in Methane (CH₄) is:", opts: ["sp", "sp²", "sp³", "sp³d"], ans: 2, exp: "4 sigma bonds, 0 lone pairs → sp³ (tetrahedral, 109.5°)." },
      { ch: "Chemical Bonding", q: "What is the bond order of the O₂ molecule?", opts: ["1", "2", "2.5", "3"], ans: 1, exp: "O₂ has bond order = (10 - 6)/2 = 2 (double bond)." },
      { ch: "Chemical Bonding", q: "The geometry of BF₃ molecule is:", opts: ["Tetrahedral", "Trigonal Planar", "Pyramidal", "Bent"], ans: 1, exp: "sp² hybridization with 0 lone pairs → Trigonal planar (120°)." },
      { ch: "Thermodynamics", q: "For a spontaneous process at constant temperature and pressure, ΔG must be:", opts: ["Positive", "Negative", "Zero", "Infinite"], ans: 1, exp: "ΔG < 0 indicates spontaneity." },
      { ch: "Equilibrium", q: "The pH of a neutral aqueous solution at 25°C is:", opts: ["0", "5", "7", "14"], ans: 2, exp: "[H⁺] = 10⁻⁷ M ⇒ pH = 7." },
      { ch: "Equilibrium", q: "A solution that resists changes in pH upon adding small amounts of acid or base is called:", opts: ["Saturated", "Isotonic", "Buffer Solution", "Colloid"], ans: 2, exp: "Buffer solutions maintain near-constant pH." },
      { ch: "Redox", q: "The oxidation number of Mn in KMnO₄ is:", opts: ["+2", "+4", "+6", "+7"], ans: 3, exp: "+1 + x + 4(-2) = 0 ⇒ x = +7." },
      { ch: "Organic GOC", q: "The IUPAC name of CH₃–CHO is:", opts: ["Methanal", "Ethanal", "Propanal", "Ethanol"], ans: 1, exp: "2 carbons + aldehyde (-CHO) → Ethanal." },
      { ch: "Organic GOC", q: "Which carbocation is the most stable?", opts: ["Primary (1°)", "Secondary (2°)", "Tertiary (3°)", "Methyl"], ans: 2, exp: "3° carbocation has maximum hyperconjugation & +I effect." },
      { ch: "Hydrocarbons", q: "Which rule predicts the major product in HBr addition to unsymmetrical alkenes?", opts: ["Hund's Rule", "Markovnikov's Rule", "Aufbau Principle", "Hess's Law"], ans: 1, exp: "Negative part (Br⁻) goes to the carbon with fewer H atoms." },
      { ch: "Hydrocarbons", q: "Benzene (C₆H₆) contains how many sigma (σ) and pi (π) bonds?", opts: ["6σ, 3π", "12σ, 3π", "12σ, 6π", "9σ, 3π"], ans: 1, exp: "6 C-C σ + 6 C-H σ = 12σ and 3 alternating π bonds." },
      { ch: "Solutions", q: "Unit of Molarity (M) is:", opts: ["mol/kg", "mol/L", "g/L", "mol⁻¹"], ans: 1, exp: "M = moles of solute / volume of solution in litres." },
      { ch: "Biomolecules", q: "Which base is NOT present in DNA?", opts: ["Adenine", "Guanine", "Cytosine", "Uracil"], ans: 3, exp: "Uracil is present in RNA; DNA has Thymine instead." }
    ],

    maths: [
      { ch: "Sets", q: "If a set A has 3 elements, the number of subsets of A is:", opts: ["3", "6", "8", "9"], ans: 2, exp: "Total subsets = 2ⁿ = 2³ = 8." },
      { ch: "Sets", q: "According to De Morgan's Law, (A ∪ B)' is equal to:", opts: ["A' ∪ B'", "A' ∩ B'", "A ∩ B", "A ∪ B"], ans: 1, exp: "Complement of union equals intersection of complements." },
      { ch: "Trigonometry", q: "The value of sin²30° + cos²30° is:", opts: ["0", "1/2", "1", "√3/2"], ans: 2, exp: "Identity: sin²θ + cos²θ = 1 for all θ." },
      { ch: "Trigonometry", q: "180° in radians is equal to:", opts: ["π/2", "π", "2π", "π/4"], ans: 1, exp: "π radians = 180°." },
      { ch: "Trigonometry", q: "sin(2x) is equal to:", opts: ["2 sin x", "2 sin x cos x", "cos²x - sin²x", "1 - 2sin²x"], ans: 1, exp: "Double angle identity: sin 2x = 2 sin x cos x." },
      { ch: "Complex Numbers", q: "The value of i² (where i = √-1) is:", opts: ["1", "-1", "i", "-i"], ans: 1, exp: "By definition, i² = -1." },
      { ch: "Complex Numbers", q: "The modulus of z = 3 + 4i is:", opts: ["3", "4", "5", "7"], ans: 2, exp: "|z| = √(3² + 4²) = √25 = 5." },
      { ch: "P & C", q: "The value of 5! (5 factorial) is:", opts: ["25", "60", "120", "720"], ans: 2, exp: "5×4×3×2×1 = 120." },
      { ch: "P & C", q: "The value of ⁿC₀ is always:", opts: ["0", "1", "n", "n!"], ans: 1, exp: "Selecting 0 items from n can be done in exactly 1 way." },
      { ch: "Quadratic", q: "If discriminant D = b² - 4ac = 0, the roots are:", opts: ["Real & Distinct", "Real & Equal", "Imaginary", "Undefined"], ans: 1, exp: "D = 0 gives equal real roots x = -b / (2a)." },
      { ch: "Coordinate Geometry", q: "The slope of the line 2x + 3y = 6 is:", opts: ["2/3", "-2/3", "3/2", "-3/2"], ans: 1, exp: "y = (-2/3)x + 2 ⇒ slope m = -2/3." },
      { ch: "Conic Sections", q: "The eccentricity (e) of a parabola is:", opts: ["e = 0", "0 < e < 1", "e = 1", "e > 1"], ans: 2, exp: "Circle: 0, Ellipse: <1, Parabola: 1, Hyperbola: >1." },
      { ch: "Limits & Derivatives", q: "lim (x→0) [sin x / x] equals:", opts: ["0", "1", "∞", "-1"], ans: 1, exp: "Standard trigonometric limit = 1." },
      { ch: "Limits & Derivatives", q: "The derivative of x³ with respect to x is:", opts: ["x²", "3x", "3x²", "x⁴/4"], ans: 2, exp: "d/dx(xⁿ) = n·xⁿ⁻¹ → 3x²." },
      { ch: "Limits & Derivatives", q: "The derivative of sin x with respect to x is:", opts: ["cos x", "-cos x", "tan x", "-sin x"], ans: 0, exp: "d/dx(sin x) = cos x." },
      { ch: "Probability", q: "When a fair die is thrown, the probability of getting an even number is:", opts: ["1/6", "1/3", "1/2", "2/3"], ans: 2, exp: "Even outcomes {2,4,6} = 3/6 = 1/2." },
      { ch: "Statistics", q: "If variance of data is 25, its standard deviation (SD) is:", opts: ["5", "12.5", "25", "625"], ans: 0, exp: "SD = √Variance = √25 = 5." },
      { ch: "Real Numbers", q: "HCF(12, 18) × LCM(12, 18) equals:", opts: ["180", "216", "144", "36"], ans: 1, exp: "HCF × LCM = 12 × 18 = 216." }
    ],

    science: [
      { ch: "Chemical Reactions", q: "Which gas is evolved when Zinc reacts with dilute HCl?", opts: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen"], ans: 1, exp: "Zn + 2HCl → ZnCl₂ + H₂↑." },
      { ch: "Acids & Bases", q: "The pH value of pure water is:", opts: ["0", "5", "7", "14"], ans: 2, exp: "Pure water is neutral (pH = 7)." },
      { ch: "Acids & Bases", q: "Which acid is present in lemon/citrus fruits?", opts: ["Acetic acid", "Citric acid", "Lactic acid", "Formic acid"], ans: 1, exp: "Citrus fruits contain citric acid." },
      { ch: "Metals & Non-metals", q: "Which metal is liquid at room temperature?", opts: ["Sodium", "Mercury", "Iron", "Aluminium"], ans: 1, exp: "Mercury (Hg) is the only liquid metal at room temperature." },
      { ch: "Life Processes", q: "Which organelle is called the 'Powerhouse of the Cell'?", opts: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], ans: 2, exp: "Mitochondria produce ATP during cellular respiration." },
      { ch: "Life Processes", q: "Photosynthesis takes place in which cell organelle?", opts: ["Chloroplast", "Mitochondria", "Vacuole", "Lysosome"], ans: 0, exp: "Chloroplasts contain chlorophyll needed for photosynthesis." },
      { ch: "Light", q: "Which mirror is used as a rear-view mirror in vehicles?", opts: ["Plane mirror", "Concave mirror", "Convex mirror", "Parabolic mirror"], ans: 2, exp: "Convex mirrors give an erect, diminished, wide field of view." },
      { ch: "Electricity", q: "The SI unit of electric current is:", opts: ["Volt", "Ampere", "Ohm", "Watt"], ans: 1, exp: "Electric current (I) is measured in Amperes (A)." },
      { ch: "Electricity", q: "According to Ohm's Law, V equals:", opts: ["I / R", "I × R", "R / I", "I²R"], ans: 1, exp: "V = I × R." },
      { ch: "Magnetism", q: "Like magnetic poles always:", opts: ["Attract each other", "Repel each other", "Do nothing", "Cancel out"], ans: 1, exp: "N-N and S-S repel; N-S attract." },
      { ch: "Motion & Force", q: "The SI unit of Force is:", opts: ["Joule", "Watt", "Newton", "Pascal"], ans: 2, exp: "Force is measured in Newtons (N)." },
      { ch: "Sound", q: "Sound cannot travel through:", opts: ["Solids", "Liquids", "Gases", "Vacuum"], ans: 3, exp: "Sound needs a material medium to propagate." },
      { ch: "Environment", q: "The ozone layer protects Earth from harmful:", opts: ["Infrared rays", "Ultraviolet (UV) rays", "X-rays", "Radio waves"], ans: 1, exp: "Ozone absorbs UV radiation in the stratosphere." },
      { ch: "Food & Nutrition", q: "Deficiency of Vitamin C causes:", opts: ["Rickets", "Scurvy", "Night blindness", "Goitre"], ans: 1, exp: "Vitamin C deficiency leads to scurvy." },
      { ch: "Air & Water", q: "Which gas makes up about 78% of Earth's atmosphere?", opts: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"], ans: 2, exp: "Dry air is ~78% N₂ and ~21% O₂." }
    ],

    biology: [
      { ch: "Cell Biology", q: "Which organelle is known as the 'Powerhouse of the Cell'?", opts: ["Ribosome", "Mitochondria", "Nucleus", "Lysosome"], ans: 1, exp: "Site of aerobic respiration and ATP synthesis." },
      { ch: "Cell Biology", q: "Lysosomes are called 'suicidal bags' because they contain:", opts: ["Hormones", "Hydrolytic enzymes", "ATP", "Lipids"], ans: 1, exp: "Digestive enzymes can break down the cell itself." },
      { ch: "Cell Division", q: "Meiosis results in how many haploid daughter cells?", opts: ["1", "2", "4", "8"], ans: 2, exp: "One diploid cell undergoes two divisions to form 4 haploid cells." },
      { ch: "Plant Physiology", q: "The dark reaction (Calvin Cycle) occurs in the:", opts: ["Grana", "Stroma", "Cytoplasm", "Matrix"], ans: 1, exp: "Light reaction in thylakoids/grana; dark reaction in stroma." },
      { ch: "Human Physiology", q: "The functional unit of the kidney is the:", opts: ["Neuron", "Nephron", "Alveolus", "Sarcomere"], ans: 1, exp: "Each kidney has ~1 million nephrons for filtration." },
      { ch: "Human Physiology", q: "Which blood group is known as the 'Universal Donor'?", opts: ["AB+", "AB-", "O-", "A+"], ans: 2, exp: "O negative lacks A, B, and Rh antigens." },
      { ch: "Genetics", q: "Mendel's monohybrid cross F₂ phenotypic ratio is:", opts: ["1:2:1", "3:1", "9:3:3:1", "2:1"], ans: 1, exp: "3 Dominant : 1 Recessive (genotypic ratio is 1:2:1)." },
      { ch: "Classification", q: "Who proposed the Five Kingdom Classification?", opts: ["Linnaeus", "R.H. Whittaker", "Darwin", "Mendel"], ans: 1, exp: "Whittaker (1969): Monera, Protista, Fungi, Plantae, Animalia." },
      { ch: "Circulation", q: "Normal resting human heart rate is approximately:", opts: ["40 bpm", "72 bpm", "110 bpm", "140 bpm"], ans: 1, exp: "Average healthy adult rate is ~72 beats per minute." },
      { ch: "Neural Control", q: "The structural and functional unit of the nervous system is:", opts: ["Nephron", "Neuron", "Axon", "Tendon"], ans: 1, exp: "Neurons transmit electrical and chemical impulses." }
    ],

    sst: [
      { ch: "Civics", q: "Who is known as the Father of the Indian Constitution?", opts: ["Mahatma Gandhi", "Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"], ans: 1, exp: "Dr. B.R. Ambedkar chaired the Drafting Committee." },
      { ch: "History", q: "The Quit India Movement was launched in which year?", opts: ["1920", "1930", "1942", "1947"], ans: 2, exp: "Launched in August 1942 by Mahatma Gandhi." },
      { ch: "Geography", q: "The Tropic of Cancer passes through how many Indian states?", opts: ["6", "7", "8", "9"], ans: 2, exp: "8 states: GJ, RJ, MP, CG, JH, WB, TR, MZ." },
      { ch: "Geography", q: "Which soil is most suitable for growing cotton in India?", opts: ["Alluvial", "Black (Regur)", "Laterite", "Desert"], ans: 1, exp: "Black cotton soil retains moisture well." },
      { ch: "Civics", q: "The minimum voting age in India is:", opts: ["16 years", "18 years", "21 years", "25 years"], ans: 1, exp: "Reduced from 21 to 18 by the 61st Amendment." },
      { ch: "Economics", q: "Agriculture belongs to which sector of the economy?", opts: ["Primary", "Secondary", "Tertiary", "Quaternary"], ans: 0, exp: "Primary sector extracts natural resources directly." },
      { ch: "History", q: "The Jallianwala Bagh massacre occurred in:", opts: ["1915", "1919", "1922", "1931"], ans: 1, exp: "13 April 1919 in Amritsar." },
      { ch: "Economics", q: "Which institution prints currency notes in India (except ₹1)?", opts: ["SBI", "RBI", "Ministry of Finance", "SEBI"], ans: 1, exp: "Reserve Bank of India (RBI)." },
      { ch: "Geography", q: "The longest river flowing entirely within India is:", opts: ["Ganga", "Godavari", "Yamuna", "Brahmaputra"], ans: 0, exp: "Ganga is India's longest river system." },
      { ch: "Civics", q: "How many Fundamental Rights are currently guaranteed in India?", opts: ["5", "6", "7", "8"], ans: 1, exp: "6 Fundamental Rights (Right to Property was removed)." }
    ],

    english: [
      { ch: "Grammar", q: "Choose the correct passive voice: 'He writes a letter.'", opts: ["A letter is written by him.", "A letter was written by him.", "A letter wrote by him.", "A letter has written by him."], ans: 0, exp: "Present simple passive: is/am/are + V3." },
      { ch: "Grammar", q: "Fill in the blank: 'She has been studying ____ morning.'", opts: ["for", "since", "from", "at"], ans: 1, exp: "Use 'since' for a specific point in time." },
      { ch: "Grammar", q: "Synonym of 'ABUNDANT' is:", opts: ["Scarce", "Plentiful", "Empty", "Tiny"], ans: 1, exp: "Abundant means existing in large quantities." },
      { ch: "Grammar", q: "Antonym of 'OPTIMIST' is:", opts: ["Idealist", "Pessimist", "Realist", "Artist"], ans: 1, exp: "Optimist expects good; pessimist expects bad." },
      { ch: "Grammar", q: "Identify the correctly spelt word:", opts: ["Definately", "Definitely", "Definatly", "Definetely"], ans: 1, exp: "Correct spelling: D-E-F-I-N-I-T-E-L-Y." },
      { ch: "Grammar", q: "Fill in: 'An apple a day keeps ____ doctor away.'", opts: ["a", "an", "the", "no article"], ans: 2, exp: "Standard idiom uses 'the'." },
      { ch: "Grammar", q: "Change to indirect speech: He said, 'I am busy.'", opts: ["He said that he is busy.", "He said that he was busy.", "He told he was busy.", "He said I was busy."], ans: 1, exp: "Present tense 'am' backshifts to past 'was'." },
      { ch: "Writing", q: "A formal letter to the Editor ends with:", opts: ["Yours lovingly", "Yours truly / sincerely", "Best buddy", "See you soon"], ans: 1, exp: "Formal letters use 'Yours truly' or 'Yours sincerely'." }
    ],

    hindi: [
      { ch: "व्याकरण", q: "'विद्यालय' में कौन-सी सन्धि है?", opts: ["गुण सन्धि", "दीर्घ सन्धि", "यण सन्धि", "वृद्धि सन्धि"], ans: 1, exp: "विद्या + आलय = विद्यालय (दीर्घ स्वर सन्धि)।" },
      { ch: "व्याकरण", q: "'नीलकमल' में कौन-सा समास है?", opts: ["द्वन्द्व समास", "कर्मधारय समास", "द्विगु समास", "अव्ययीभाव समास"], ans: 1, exp: "विशेषण-विशेष्य संबंध → कर्मधारय समास।" },
      { ch: "साहित्य", q: "'गोदान' उपन्यास के लेखक कौन हैं?", opts: ["जयशंकर प्रसाद", "मुंशी प्रेमचन्द", "महादेवी वर्मा", "रामधारी सिंह दिनकर"], ans: 1, exp: "'गोदान' मुंशी प्रेमचन्द की प्रसिद्ध रचना है।" },
      { ch: "व्याकरण", q: "'अँधेरे में तीर चलाना' मुहावरे का अर्थ है:", opts: ["निशाना लगाना", "अनुमान से कार्य करना", "भाग जाना", "गुस्सा होना"], ans: 1, exp: "बिना पक्की जानकारी के अंदाज़े से काम करना।" },
      { ch: "काव्य सौन्दर्य", q: "'तरनि तनूजा तट तमाल तरुवर बहु छाए' में कौन-सा अलंकार है?", opts: ["उपमा", "अनुप्रास", "रूपक", "यमक"], ans: 1, exp: "'त' वर्ण की आवृत्ति → अनुप्रास अलंकार।" },
      { ch: "साहित्य", q: "'कामायनी' महाकाव्य के रचयिता हैं:", opts: ["सूर्यकान्त त्रिपाठी निराला", "जयशंकर प्रसाद", "सुमित्रानन्दन पन्त", "हरिवंश राय बच्चन"], ans: 1, exp: "'कामायनी' जयशंकर प्रसाद का प्रसिद्ध महाकाव्य है।" },
      { ch: "व्याकरण", q: "'जल' का पर्यायवाची शब्द नहीं है:", opts: ["नीर", "वारि", "अनल", "तोय"], ans: 2, exp: "'अनल' का अर्थ अग्नि (आग) होता है।" },
      { ch: "व्याकरण", q: "'आलोक' का विलोम शब्द क्या है?", opts: ["प्रकाश", "अन्धकार", "दिन", "सूर्य"], ans: 1, exp: "आलोक = प्रकाश, विलोम = अन्धकार।" }
    ]
  },

  // ===== DESCRIPTIVE / SUBJECTIVE QUESTION BANK (VSA / SA / LA with Model Answers) =====
  subjective: {
    physics: [
      { type: "VSA", ch: "Physical World", q: "Write the SI unit and dimensional formula of Power.", model: "SI Unit: Watt (J/s). Dimensional Formula: [ML²T⁻³]." },
      { type: "VSA", ch: "Laws of Motion", q: "Define impulse of a force.", model: "Impulse is the product of large force and short time interval: J = F × Δt = Δp (change in momentum)." },
      { type: "VSA", ch: "Gravitation", q: "What is the value of acceleration due to gravity (g) at the centre of the Earth?", model: "Zero (g' = g(1 - d/R); at d = R, g' = 0)." },
      { type: "VSA", ch: "Thermodynamics", q: "State the Zeroth Law of Thermodynamics.", model: "If bodies A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other." },
      { type: "SA", ch: "Kinematics", q: "Derive the second equation of motion s = ut + ½at² using calculus or graphical method.", model: "v = ds/dt ⇒ ds = (u + at)dt. Integrating from 0 to t: s = ut + ½at². Show clear limits and label graph area." },
      { type: "SA", ch: "Work & Energy", q: "State and prove the Work–Energy Theorem.", model: "Work done by net force equals change in kinetic energy: W = ∫F·dx = ∫m(dv/dt)dx = ∫mv·dv = ½mv² - ½mu²." },
      { type: "SA", ch: "Fluids", q: "State Pascal's Law and give two practical applications.", model: "Pressure applied to an enclosed fluid is transmitted undiminished to every point. Applications: Hydraulic lift, hydraulic brakes." },
      { type: "LA", ch: "Motion in a Plane", q: "Show that the path of a projectile is parabolic. Derive expressions for Time of Flight (T), Maximum Height (H), and Horizontal Range (R).", model: "x = (u cosθ)t, y = (u sinθ)t - ½gt². Eliminating t gives y = x tanθ - gx²/(2u²cos²θ) (parabola). T = 2u sinθ/g, H = u²sin²θ/(2g), R = u²sin2θ/g." },
      { type: "LA", ch: "Thermodynamics", q: "Explain the Carnot Cycle with a labelled P–V diagram and derive the efficiency formula η = 1 - T₂/T₁.", model: "4 reversible steps: (1) Isothermal expansion, (2) Adiabatic expansion, (3) Isothermal compression, (4) Adiabatic compression. Net work W = Q₁ - Q₂ ⇒ η = W/Q₁ = 1 - Q₂/Q₁ = 1 - T₂/T₁." },
      { type: "LA", ch: "Fluids", q: "State and derive Bernoulli's Theorem for steady, incompressible, non-viscous flow.", model: "Using Work-Energy Theorem on a tube of flow: (P₁ - P₂)V = ½m(v₂² - v₁²) + mg(h₂ - h₁). Divide by V: P + ½ρv² + ρgh = Constant." }
    ],
    chemistry: [
      { type: "VSA", ch: "Mole Concept", q: "Define limiting reagent.", model: "The reactant that is completely consumed first in a chemical reaction and limits the amount of product formed." },
      { type: "VSA", ch: "Structure of Atom", q: "State Heisenberg's Uncertainty Principle.", model: "Δx · Δp ≥ h / (4π). Exact position and exact momentum cannot be measured simultaneously." },
      { type: "SA", ch: "Chemical Bonding", q: "Explain why H₂O is bent while CO₂ is linear using VSEPR theory.", model: "CO₂ has 2 bond pairs, 0 lone pairs (sp, 180°). H₂O has 2 bond pairs, 2 lone pairs (sp³); lp–lp repulsion compresses bond angle to 104.5°." },
      { type: "SA", ch: "Equilibrium", q: "State Le Chatelier's Principle with one industrial example.", model: "A system at equilibrium shifts to counteract any change in T, P, or concentration. Example: Haber Process (N₂ + 3H₂ ⇌ 2NH₃, ΔH < 0) favours high pressure & moderate temperature." },
      { type: "LA", ch: "Organic GOC", q: "Explain Inductive effect, Resonance effect, and Hyperconjugation with examples.", model: "Define each electronic effect, direction (+I/-I, +R/-R), and how they stabilize carbocations (3° > 2° > 1°)." },
      { type: "LA", ch: "Thermodynamics", q: "Derive the relation ΔG = ΔH - TΔS and explain spontaneity conditions for all 4 sign combinations.", model: "From Second Law, ΔS_total = ΔS_sys + ΔS_surr = ΔS - ΔH/T. Multiply by -T: ΔG = ΔH - TΔS. Spontaneous when ΔG < 0." }
    ],
    maths: [
      { type: "VSA", ch: "Sets", q: "If n(A)=20, n(B)=25, n(A∩B)=10, find n(A∪B).", model: "n(A∪B) = n(A) + n(B) - n(A∩B) = 20 + 25 - 10 = 35." },
      { type: "VSA", ch: "Limits", q: "Evaluate: lim (x→2) [(x² - 4) / (x - 2)].", model: "Factor numerator: (x-2)(x+2)/(x-2) = x+2. Putting x=2 gives 4." },
      { type: "SA", ch: "Complex Numbers", q: "Express (3 + 4i) / (1 - i) in the standard form a + ib.", model: "Multiply by conjugate (1+i)/(1+i): (3 + 3i + 4i + 4i²)/(1 + 1) = (-1 + 7i)/2 = -1/2 + (7/2)i." },
      { type: "SA", ch: "Derivatives", q: "Find the derivative of sin x using the First Principle.", model: "lim(h→0) [sin(x+h)-sin x]/h = lim(h→0) [2 cos(x+h/2) sin(h/2)]/h = cos x." },
      { type: "LA", ch: "Statistics", q: "Write formulas for Mean Deviation about Mean, Variance (σ²), and Standard Deviation (σ) for grouped data.", model: "MD = Σf|x - x̄| / N, Variance σ² = Σf(x - x̄)² / N, SD σ = √σ²." },
      { type: "LA", ch: "Trigonometry", q: "Prove that: (sin 5x + sin 3x) / (cos 5x + cos 3x) = tan 4x.", model: "Numerator = 2 sin4x cosx; Denominator = 2 cos4x cosx. Cancel 2 cosx → sin4x/cos4x = tan 4x." }
    ],
    science: [
      { type: "VSA", ch: "Electricity", q: "State Ohm's Law and write its formula.", model: "At constant temperature, V ∝ I ⇒ V = I × R (SI unit of R is Ohm Ω)." },
      { type: "VSA", ch: "Acids & Bases", q: "Write the chemical formula of Baking Soda and Washing Soda.", model: "Baking Soda: NaHCO₃ | Washing Soda: Na₂CO₃·10H₂O." },
      { type: "SA", ch: "Light", q: "Distinguish between a concave mirror and a convex mirror with one use each.", model: "Concave converges light (used in headlights/dentist mirrors). Convex diverges light (used as rear-view mirror)." },
      { type: "LA", ch: "Life Processes", q: "Explain the human digestive system with key enzymes (Amylase, Pepsin, Trypsin, Lipase).", model: "Mouth (salivary amylase → starch to sugar) → Stomach (HCl + pepsin → proteins) → Small Intestine (bile + trypsin + lipase → complete digestion & villi absorption)." }
    ]
  },

  /**
   * Generates a FULL multi-section exam paper matching the blueprint (NEVER just 2 questions!)
   */
  generatePaper(cls, subjectId, examType) {
    const bp = window.EXAM_PATTERNS.getBlueprint(cls, subjectId, examType);
    const mcqPool = [...(this.mcq[subjectId] || this.mcq.science)];
    const subjPool = [...(this.subjective[subjectId] || this.subjective.science)];

    // Deterministic-friendly shuffle
    const shuffle = arr => arr.sort(() => Math.random() - 0.5);
    shuffle(mcqPool);
    shuffle(subjPool);

    const questions = [];
    let qNum = 1;

    bp.sections.forEach(sec => {
      if (sec.type === "MCQ") {
        // Fill full section count (repeat with re-shuffle if pool smaller)
        for (let i = 0; i < sec.count; i++) {
          const base = mcqPool[i % mcqPool.length];
          questions.push({
            num: qNum++,
            section: sec.code,
            sectionLabel: sec.label,
            kind: "MCQ",
            marks: sec.marksEach,
            ch: base.ch,
            q: base.q,
            opts: base.opts,
            ans: base.ans,
            exp: base.exp
          });
        }
      } else {
        // Subjective questions matched by type (VSA / SA / LA) with fallback
        const preferred = subjPool.filter(item =>
          (sec.type.startsWith("VSA") && item.type === "VSA") ||
          (sec.type.startsWith("SA") && item.type === "SA") ||
          (sec.type === "LA" && item.type === "LA")
        );
        const pool = preferred.length > 0 ? preferred : subjPool;
        for (let i = 0; i < sec.count; i++) {
          const base = pool[i % pool.length];
          questions.push({
            num: qNum++,
            section: sec.code,
            sectionLabel: sec.label,
            kind: "SUBJECTIVE",
            marks: sec.marksEach,
            ch: base.ch,
            q: base.q,
            model: base.model
          });
        }
      }
    });

    return { blueprint: bp, questions };
  }
};
