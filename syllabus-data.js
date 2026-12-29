/**
 * Saraswati for TV — Complete Syllabus & Line-by-Line Chapters (Classes 6 to 12)
 * Aligned with UPMSP & NCERT/CBSE curricula.
 */
window.SYLLABUS_DATA = {
  // Subjects available per class
  getSubjects(cls) {
    const n = parseInt(cls, 10);
    if (n >= 11) {
      return [
        { id: "physics", name: "Physics", hi: "भौतिक विज्ञान", icon: "⚛️", tag: "70T + 30P", desc: "Derivations, numericals, graphs & laws" },
        { id: "chemistry", name: "Chemistry", hi: "रसायन विज्ञान", icon: "🧪", tag: "70T + 30P", desc: "Physical, Inorganic & Organic reactions" },
        { id: "maths", name: "Mathematics", hi: "गणित", icon: "📐", tag: "100 Theory", desc: "Algebra, Calculus, Coordinate & Trig" },
        { id: "biology", name: "Biology", hi: "जीव विज्ञान", icon: "🧬", tag: "70T + 30P", desc: "NCERT line-by-line diagrams & genetics" },
        { id: "english", name: "English", hi: "अंग्रेज़ी", icon: "📘", tag: "100 Theory", desc: "Reading, Writing, Grammar & Literature" },
        { id: "hindi", name: "Hindi", hi: "हिन्दी", icon: "📜", tag: "100 Theory", desc: "गद्य, पद्य, संस्कृत खण्ड व व्याकरण" }
      ];
    }
    return [
      { id: "science", name: "Science", hi: "विज्ञान", icon: "🔬", tag: n >= 9 ? "70T + 30I" : "80W + 20I", desc: "Physics, Chemistry & Biology combined" },
      { id: "maths", name: "Mathematics", hi: "गणित", icon: "📐", tag: n >= 9 ? "70T + 30I" : "80W + 20I", desc: "Concepts, theorems & step-by-step sums" },
      { id: "sst", name: "Social Science", hi: "सामाजिक विज्ञान", icon: "🌍", tag: n >= 9 ? "70T + 30I" : "80W + 20I", desc: "History, Geography, Civics & Economics" },
      { id: "english", name: "English", hi: "अंग्रेज़ी", icon: "📘", tag: n >= 9 ? "70T + 30I" : "80W + 20I", desc: "Comprehension, Grammar & Literature" },
      { id: "hindi", name: "Hindi", hi: "हिन्दी", icon: "📜", tag: n >= 9 ? "70T + 30I" : "80W + 20I", desc: "गद्यांश, पद्यांश, व्याकरण व लेखन" }
    ];
  },

  chapters: {
    "11_physics": [
      { no: 1, unit: "Unit I", title: "Physical World & Measurement (भौतिक जगत तथा मापन)", marks: "2 Marks", topics: ["SI Units & Errors", "Significant Figures", "Dimensional Analysis", "Homogeneity Principle"] },
      { no: 2, unit: "Unit II", title: "Kinematics — Motion in a Straight Line (सरल रेखा में गति)", marks: "4 Marks", topics: ["Position-Time & v-t Graphs", "Equations of Motion", "Relative Velocity", "Free Fall"] },
      { no: 3, unit: "Unit II", title: "Motion in a Plane (समतल में गति)", marks: "4 Marks", topics: ["Scalars & Vectors", "Dot & Cross Product", "Projectile Motion", "Uniform Circular Motion"] },
      { no: 4, unit: "Unit III", title: "Laws of Motion (गति के नियम)", marks: "7 Marks", topics: ["Newton's 3 Laws", "Momentum & Impulse", "Friction (Static & Kinetic)", "Banked Roads"] },
      { no: 5, unit: "Unit IV", title: "Work, Energy and Power (कार्य, ऊर्जा और शक्ति)", marks: "7 Marks", topics: ["Work-Energy Theorem", "Potential & Kinetic Energy", "Power", "Elastic & Inelastic Collisions"] },
      { no: 6, unit: "Unit V", title: "Motion of System of Particles & Rigid Body (घूर्णन गति)", marks: "7 Marks", topics: ["Centre of Mass", "Torque & Angular Momentum", "Moment of Inertia", "Conservation of L"] },
      { no: 7, unit: "Unit VI", title: "Gravitation (गुरुत्वाकर्षण)", marks: "7 Marks", topics: ["Kepler's Laws", "Universal Law of Gravitation", "Variation of g", "Escape & Orbital Velocity"] },
      { no: 8, unit: "Unit VII", title: "Mechanical Properties of Solids (ठोसों के यांत्रिक गुण)", marks: "3 Marks", topics: ["Stress & Strain", "Hooke's Law", "Young's Modulus", "Poisson's Ratio"] },
      { no: 9, unit: "Unit VII", title: "Mechanical Properties of Fluids (तरलों के यांत्रिक गुण)", marks: "4 Marks", topics: ["Pascal's Law", "Viscosity & Stokes' Law", "Bernoulli's Theorem", "Surface Tension & Capillarity"] },
      { no: 10, unit: "Unit VII", title: "Thermal Properties of Matter (द्रव्य के तापीय गुण)", marks: "3 Marks", topics: ["Thermal Expansion", "Specific Heat & Calorimetry", "Conduction/Convection/Radiation", "Wien's & Stefan's Law"] },
      { no: 11, unit: "Unit VIII", title: "Thermodynamics (ऊष्मागतिकी)", marks: "9 Marks", topics: ["Zeroth & First Law", "Isothermal & Adiabatic Processes", "Second Law", "Carnot Engine"] },
      { no: 12, unit: "Unit IX", title: "Kinetic Theory of Gases (अणुगति सिद्धांत)", marks: "6 Marks", topics: ["Ideal Gas Equation", "RMS Speed & Pressure", "Degrees of Freedom", "Mean Free Path"] },
      { no: 13, unit: "Unit X", title: "Oscillations (दोलन)", marks: "5 Marks", topics: ["Simple Harmonic Motion (SHM)", "Energy in SHM", "Simple Pendulum", "Spring Oscillations"] },
      { no: 14, unit: "Unit X", title: "Waves (तरंगें)", marks: "5 Marks", topics: ["Transverse & Longitudinal Waves", "Wave Speed", "Standing Waves & Pipes", "Beats"] }
    ],
    "11_chemistry": [
      { no: 1, unit: "Unit I", title: "Some Basic Concepts of Chemistry (मोल अवधारणा)", marks: "7 Marks", topics: ["Mole Concept", "Molarity & Molality", "Stoichiometry", "Limiting Reagent"] },
      { no: 2, unit: "Unit II", title: "Structure of Atom (परमाणु संरचना)", marks: "9 Marks", topics: ["Bohr Model", "de Broglie & Heisenberg", "Quantum Numbers", "Aufbau & Hund's Rule"] },
      { no: 3, unit: "Unit III", title: "Classification of Elements & Periodicity (आवर्त सारणी)", marks: "6 Marks", topics: ["Atomic Radius", "Ionization Enthalpy", "Electron Gain Enthalpy", "Electronegativity"] },
      { no: 4, unit: "Unit IV", title: "Chemical Bonding & Molecular Structure (रासायनिक आबंधन)", marks: "7 Marks", topics: ["VSEPR Theory", "Hybridization", "MOT & Bond Order", "Hydrogen Bonding"] },
      { no: 5, unit: "Unit V", title: "Chemical Thermodynamics (ऊष्मागतिकी)", marks: "9 Marks", topics: ["Enthalpy & Hess's Law", "Entropy (ΔS)", "Gibbs Free Energy (ΔG)", "Spontaneity"] },
      { no: 6, unit: "Unit VI", title: "Equilibrium (साम्यावस्था)", marks: "7 Marks", topics: ["Kp & Kc", "Le Chatelier's Principle", "pH & Buffer Solutions", "Solubility Product (Ksp)"] },
      { no: 7, unit: "Unit VII", title: "Redox Reactions (रेडॉक्स अभिक्रियाएँ)", marks: "4 Marks", topics: ["Oxidation Number", "Balancing Redox", "Electrochemical Series"] },
      { no: 8, unit: "Unit VIII", title: "Organic Chemistry — Basic Principles (GOC)", marks: "11 Marks", topics: ["IUPAC Naming", "Isomerism", "Inductive/Resonance/Hyperconjugation", "Carbocations & Free Radicals"] },
      { no: 9, unit: "Unit IX", title: "Hydrocarbons (हाइड्रोकार्बन)", marks: "10 Marks", topics: ["Alkanes & Conformations", "Alkenes & Markovnikov Rule", "Alkynes", "Benzene & Aromaticity"] }
    ],
    "11_maths": [
      { no: 1, unit: "Unit I", title: "Sets (समुच्चय)", marks: "9 Marks", topics: ["Venn Diagrams", "Union/Intersection/Complement", "De Morgan's Laws", "Power Set"] },
      { no: 2, unit: "Unit I", title: "Relations and Functions (संबंध एवं फलन)", marks: "9 Marks", topics: ["Cartesian Product", "Domain & Range", "Modulus/Signum/Greatest Integer"] },
      { no: 3, unit: "Unit I", title: "Trigonometric Functions (त्रिकोणमितीय फलन)", marks: "10 Marks", topics: ["Radians & Degrees", "Compound Angles", "sin 2x / cos 2x / tan 2x", "General Solutions"] },
      { no: 4, unit: "Unit II", title: "Complex Numbers & Quadratic Equations (सम्मिश्र संख्याएँ)", marks: "10 Marks", topics: ["Powers of i", "Modulus & Conjugate", "Argand Plane", "Polar Form"] },
      { no: 5, unit: "Unit II", title: "Linear Inequalities (रैखिक असमिकाएँ)", marks: "6 Marks", topics: ["Algebraic Solutions", "Number Line Graphing"] },
      { no: 6, unit: "Unit II", title: "Permutations & Combinations (क्रमचय एवं संचय)", marks: "10 Marks", topics: ["Fundamental Counting", "nPr & nCr", "Circular/Word Problems"] },
      { no: 7, unit: "Unit II", title: "Binomial Theorem & Sequences/Series (द्विपद प्रमेय व श्रेणी)", marks: "9 Marks", topics: ["Binomial Expansion", "General Term", "GP Sum & AM-GM"] },
      { no: 8, unit: "Unit III", title: "Straight Lines, Conic Sections & 3D Geometry", marks: "15 Marks", topics: ["Slope & Distance", "Circle/Parabola/Ellipse/Hyperbola", "3D Distance & Section"] },
      { no: 9, unit: "Unit IV", title: "Limits and Derivatives (सीमा और अवकलज)", marks: "10 Marks", topics: ["Standard Limits", "First Principle", "Product & Quotient Rule"] },
      { no: 10, unit: "Unit V", title: "Statistics and Probability (सांख्यिकी व प्रायिकता)", marks: "12 Marks", topics: ["Mean Deviation", "Variance & SD", "Events & Axiomatic Probability"] }
    ],
    "11_biology": [
      { no: 1, unit: "Unit I", title: "Diversity in Living World (जीव जगत में विविधता)", marks: "15 Marks", topics: ["Taxonomy", "Five Kingdom Classification", "Plant & Animal Kingdom"] },
      { no: 2, unit: "Unit II", title: "Structural Organisation in Plants & Animals", marks: "10 Marks", topics: ["Morphology & Anatomy of Flowering Plants", "Animal Tissues & Frog"] },
      { no: 3, unit: "Unit III", title: "Cell: Structure and Functions (कोशिका)", marks: "15 Marks", topics: ["Prokaryotic vs Eukaryotic", "Biomolecules & Enzymes", "Mitosis & Meiosis"] },
      { no: 4, unit: "Unit IV", title: "Plant Physiology (पादप कार्यिकी)", marks: "12 Marks", topics: ["Photosynthesis", "Respiration in Plants", "Plant Growth Regulators"] },
      { no: 5, unit: "Unit V", title: "Human Physiology (मानव कार्यिकी)", marks: "18 Marks", topics: ["Breathing & Gas Exchange", "Circulation & Heart", "Excretion & Nephron", "Neural & Chemical Coordination"] }
    ],
    "12_physics": [
      { no: 1, unit: "Unit I", title: "Electric Charges, Fields & Potential (स्थिर वैद्युत)", marks: "8 Marks", topics: ["Coulomb's Law", "Gauss's Theorem", "Dipole", "Capacitors"] },
      { no: 2, unit: "Unit II", title: "Current Electricity (धारा वैद्युत)", marks: "7 Marks", topics: ["Ohm's Law & Drift Velocity", "Kirchhoff's Laws", "Wheatstone Bridge", "Meter Bridge"] },
      { no: 3, unit: "Unit III", title: "Moving Charges, Magnetism & Matter (चुम्बकत्व)", marks: "8 Marks", topics: ["Biot-Savart Law", "Ampere's Law", "Galvanometer", "Para/Dia/Ferro"] },
      { no: 4, unit: "Unit IV", title: "EMI & Alternating Current (विद्युत चुम्बकीय प्रेरण व AC)", marks: "8 Marks", topics: ["Faraday's & Lenz's Law", "Self/Mutual Inductance", "LCR Circuit", "Transformer"] },
      { no: 5, unit: "Unit V", title: "Electromagnetic Waves (विद्युत चुम्बकीय तरंगें)", marks: "4 Marks", topics: ["Displacement Current", "EM Spectrum"] },
      { no: 6, unit: "Unit VI", title: "Ray Optics & Wave Optics (प्रकाशिकी)", marks: "13 Marks", topics: ["Lens Maker's Formula", "Prism & TIR", "Young's Double Slit", "Diffraction"] },
      { no: 7, unit: "Unit VII", title: "Dual Nature of Radiation & Matter", marks: "6 Marks", topics: ["Photoelectric Effect", "Einstein Equation", "de Broglie Wavelength"] },
      { no: 8, unit: "Unit VIII", title: "Atoms and Nuclei (परमाणु तथा नाभिक)", marks: "8 Marks", topics: ["Bohr Model", "Binding Energy", "Fission & Fusion"] },
      { no: 9, unit: "Unit IX", title: "Semiconductor Electronics (अर्धचालक इलेक्ट्रॉनिकी)", marks: "8 Marks", topics: ["PN Junction Diode", "Half/Full Wave Rectifier", "Logic Gates Basics"] }
    ],
    "12_chemistry": [
      { no: 1, unit: "Unit I", title: "Solutions (विलयन)", marks: "7 Marks", topics: ["Raoult's Law", "Colligative Properties", "van 't Hoff Factor"] },
      { no: 2, unit: "Unit II", title: "Electrochemistry (वैद्युत रसायन)", marks: "9 Marks", topics: ["Nernst Equation", "Kohlrausch Law", "Faraday's Laws", "Batteries"] },
      { no: 3, unit: "Unit III", title: "Chemical Kinetics (रासायनिक बलगतिकी)", marks: "7 Marks", topics: ["Order & Molecularity", "First Order Half-Life", "Arrhenius Equation"] },
      { no: 4, unit: "Unit IV", title: "d- and f-Block Elements", marks: "7 Marks", topics: ["Lanthanoid Contraction", "KMnO4 & K2Cr2O7", "Coloured Ions"] },
      { no: 5, unit: "Unit V", title: "Coordination Compounds (उपसहसंयोजन यौगिक)", marks: "7 Marks", topics: ["IUPAC Naming", "VBT & CFT", "Isomerism"] },
      { no: 6, unit: "Unit VI", title: "Haloalkanes & Haloarenes", marks: "6 Marks", topics: ["SN1 vs SN2", "Elimination", "Name Reactions"] },
      { no: 7, unit: "Unit VII", title: "Alcohols, Phenols & Ethers", marks: "6 Marks", topics: ["Reimer-Tiemann", "Kolbe Reaction", "Williamson Synthesis"] },
      { no: 8, unit: "Unit VIII", title: "Aldehydes, Ketones & Carboxylic Acids", marks: "8 Marks", topics: ["Aldol & Cannizzaro", "Tollens/Fehling Test", "HVZ Reaction"] },
      { no: 9, unit: "Unit IX", title: "Amines & Biomolecules", marks: "13 Marks", topics: ["Gabriel Phthalimide", "Diazonium Salts", "Carbohydrates/Proteins/DNA"] }
    ],
    "12_maths": [
      { no: 1, unit: "Unit I", title: "Relations, Functions & Inverse Trig", marks: "10 Marks", topics: ["Equivalence Relations", "One-One & Onto", "Principal Value Branch"] },
      { no: 2, unit: "Unit II", title: "Matrices & Determinants (आव्यूह व सारणिक)", marks: "15 Marks", topics: ["Matrix Multiplication", "Inverse via Adjoint", "Linear Systems"] },
      { no: 3, unit: "Unit III", title: "Continuity, Differentiability & Applications", marks: "20 Marks", topics: ["Chain Rule", "Logarithmic Differentiation", "Maxima & Minima"] },
      { no: 4, unit: "Unit III", title: "Integrals & Differential Equations", marks: "24 Marks", topics: ["Substitution & Parts", "Definite Properties", "Area under Curve", "Linear DE"] },
      { no: 5, unit: "Unit IV", title: "Vectors & 3D Geometry", marks: "17 Marks", topics: ["Scalar/Vector Product", "Shortest Distance between Lines"] },
      { no: 6, unit: "Unit V", title: "Linear Programming & Probability", marks: "14 Marks", topics: ["Feasible Region", "Conditional Probability", "Bayes' Theorem"] }
    ],
    "10_science": [
      { no: 1, unit: "Chemistry", title: "Chemical Reactions & Equations (रासायनिक अभिक्रियाएँ)", marks: "6 Marks", topics: ["Balancing", "Combination/Decomposition/Redox", "Corrosion & Rancidity"] },
      { no: 2, unit: "Chemistry", title: "Acids, Bases and Salts (अम्ल, क्षारक एवं लवण)", marks: "7 Marks", topics: ["pH Scale", "Bleaching Powder", "Baking & Washing Soda", "POP"] },
      { no: 3, unit: "Chemistry", title: "Metals & Non-Metals + Carbon Compounds", marks: "7 Marks", topics: ["Reactivity Series", "Ionic Bonds", "Functional Groups", "Esterification"] },
      { no: 4, unit: "Biology", title: "Life Processes (जैव प्रक्रम)", marks: "8 Marks", topics: ["Nutrition", "Respiration", "Circulation", "Excretion"] },
      { no: 5, unit: "Biology", title: "Control & Coordination + Reproduction + Heredity", marks: "12 Marks", topics: ["Neuron & Hormones", "Mendel's Laws", "Sex Determination"] },
      { no: 6, unit: "Physics", title: "Light — Reflection & Refraction + Human Eye", marks: "12 Marks", topics: ["Mirror & Lens Formula", "Snell's Law", "Myopia & Hypermetropia", "Prism"] },
      { no: 7, unit: "Physics", title: "Electricity & Magnetic Effects of Current", marks: "13 Marks", topics: ["Ohm's Law", "Series/Parallel", "Joule's Heating", "Fleming's Rules"] },
      { no: 8, unit: "Env", title: "Our Environment (हमारा पर्यावरण)", marks: "5 Marks", topics: ["Food Chain", "10% Energy Law", "Ozone Layer"] }
    ],
    "10_maths": [
      { no: 1, unit: "Unit I", title: "Real Numbers (वास्तविक संख्याएँ)", marks: "5 Marks", topics: ["Fundamental Theorem of Arithmetic", "HCF & LCM", "Irrational Proofs"] },
      { no: 2, unit: "Unit II", title: "Polynomials, Linear Eq, Quadratic & AP", marks: "18 Marks", topics: ["Zeroes & Coefficients", "Discriminant", "nth Term & Sum of AP"] },
      { no: 3, unit: "Unit III", title: "Coordinate Geometry (निर्देशांक ज्यामिति)", marks: "5 Marks", topics: ["Distance Formula", "Section Formula"] },
      { no: 4, unit: "Unit IV", title: "Triangles & Circles (त्रिभुज एवं वृत्त)", marks: "10 Marks", topics: ["BPT (Thales Theorem)", "Similarity", "Tangent Theorems"] },
      { no: 5, unit: "Unit V", title: "Trigonometry & Heights/Distances", marks: "12 Marks", topics: ["Trig Ratios", "Identities", "Angle of Elevation/Depression"] },
      { no: 6, unit: "Unit VI", title: "Areas Related to Circles + Surface Areas & Volumes", marks: "10 Marks", topics: ["Sector & Segment", "Cone/Cylinder/Sphere/Hemisphere"] },
      { no: 7, unit: "Unit VII", title: "Statistics & Probability", marks: "10 Marks", topics: ["Mean/Median/Mode", "Simple Probability"] }
    ],
    "9_science": [
      { no: 1, unit: "Chemistry", title: "Matter in Our Surroundings & Is Matter Pure", marks: "12 Marks", topics: ["States of Matter", "Evaporation", "Solutions/Colloids/Suspensions"] },
      { no: 2, unit: "Chemistry", title: "Atoms, Molecules & Structure of Atom", marks: "13 Marks", topics: ["Mole Concept", "Valency", "Rutherford & Bohr Models", "Isotopes"] },
      { no: 3, unit: "Biology", title: "Fundamental Unit of Life (Cell) & Tissues", marks: "15 Marks", topics: ["Cell Organelles", "Mitosis/Meiosis", "Plant & Animal Tissues"] },
      { no: 4, unit: "Physics", title: "Motion, Force & Laws of Motion", marks: "12 Marks", topics: ["Equations of Motion", "Newton's Laws", "Momentum Conservation"] },
      { no: 5, unit: "Physics", title: "Gravitation, Work/Energy & Sound", marks: "13 Marks", topics: ["Archimedes Principle", "KE/PE", "Echo & Frequency"] },
      { no: 6, unit: "Bio/Agri", title: "Improvement in Food Resources", marks: "5 Marks", topics: ["Crop Variety", "Manure & Fertilizers"] }
    ]
  },

  /**
   * Retrieve chapters with smart fallback so every class 6–12 & subject has full line-by-line chapters.
   */
  getChapters(cls, subjectId) {
    const key = `${cls}_${subjectId}`;
    if (this.chapters[key]) return this.chapters[key];

    // Generic full syllabus fallback for Classes 6–8 / Hindi / English / SST / Bio
    const templates = {
      science: [
        { no: 1, unit: "Unit I", title: "Food, Components & Living Organisms (भोजन एवं जीव)", marks: "12 Marks", topics: ["Nutrients", "Deficiency Diseases", "Habitats & Adaptation"] },
        { no: 2, unit: "Unit II", title: "Materials, Separation & Changes (पदार्थ एवं परिवर्तन)", marks: "14 Marks", topics: ["Solubility", "Filtration/Evaporation", "Physical vs Chemical Changes"] },
        { no: 3, unit: "Unit III", title: "Motion, Light & Shadows (गति और प्रकाश)", marks: "14 Marks", topics: ["Measurement of Length", "Types of Motion", "Reflection & Shadows"] },
        { no: 4, unit: "Unit IV", title: "Electricity, Circuits & Magnets (विद्युत एवं चुम्बक)", marks: "14 Marks", topics: ["Conductors & Insulators", "Electric Circuit", "Magnetic Poles"] },
        { no: 5, unit: "Unit V", title: "Body Movements, Plants & Respiration (जीव विज्ञान)", marks: "14 Marks", topics: ["Joints & Skeleton", "Photosynthesis", "Parts of a Flower"] },
        { no: 6, unit: "Unit VI", title: "Water, Air & Environment (जल, वायु एवं पर्यावरण)", marks: "12 Marks", topics: ["Water Cycle", "Composition of Air", "Conservation"] }
      ],
      maths: [
        { no: 1, unit: "Unit I", title: "Number System & Integers (संख्या पद्धति एवं पूर्णांक)", marks: "14 Marks", topics: ["Place Value", "BODMAS", "HCF & LCM", "Integers Operations"] },
        { no: 2, unit: "Unit II", title: "Fractions, Decimals & Ratios (भिन्न, दशमलव एवं अनुपात)", marks: "14 Marks", topics: ["Equivalent Fractions", "Ratio & Proportion", "Percentage"] },
        { no: 3, unit: "Unit III", title: "Algebra & Linear Equations (बीजगणित)", marks: "14 Marks", topics: ["Variables", "Expressions", "Simple Equations"] },
        { no: 4, unit: "Unit IV", title: "Basic Geometry, Triangles & Circles (ज्यामिति)", marks: "16 Marks", topics: ["Lines & Angles", "Angle Sum Property", "Congruence"] },
        { no: 5, unit: "Unit V", title: "Mensuration — Perimeter & Area (क्षेत्रमिति)", marks: "12 Marks", topics: ["Rectangle/Square/Triangle", "Circle Area", "Cube & Cuboid"] },
        { no: 6, unit: "Unit VI", title: "Data Handling & Graphs (आँकड़ों का प्रबंधन)", marks: "10 Marks", topics: ["Mean/Median/Mode", "Bar Graphs", "Pictographs"] }
      ],
      sst: [
        { no: 1, unit: "History", title: "Ancient / Medieval / Modern India (इतिहास)", marks: "20 Marks", topics: ["Timeline & Sources", "Empires & Administration", "Freedom Movement"] },
        { no: 2, unit: "Geography", title: "Earth, Climate, Resources & Map Work (भूगोल)", marks: "20 Marks", topics: ["Latitudes & Longitudes", "Major Landforms", "India Map Identification"] },
        { no: 3, unit: "Civics", title: "Constitution, Democracy & Local Govt (नागरिक शास्त्र)", marks: "15 Marks", topics: ["Fundamental Rights", "Parliament & Judiciary", "Panchayati Raj"] },
        { no: 4, unit: "Economics", title: "Livelihoods, Sectors & Development (अर्थशास्त्र)", marks: "15 Marks", topics: ["Primary/Secondary/Tertiary", "Money & Credit", "GDP Basics"] }
      ],
      english: [
        { no: 1, unit: "Section A", title: "Reading Comprehension (Unseen Passages)", marks: "15 Marks", topics: ["Factual & Discursive Passages", "Vocabulary & Inference"] },
        { no: 2, unit: "Section B", title: "Writing Skills (Letter, Notice, Article)", marks: "20 Marks", topics: ["Formal/Informal Letter", "Essay / Article", "Report Writing"] },
        { no: 3, unit: "Section C", title: "Grammar & Translation (व्याकरण)", marks: "25 Marks", topics: ["Tenses & Voice", "Narration", "Prepositions & Articles", "Hindi to English"] },
        { no: 4, unit: "Section D", title: "Literature — Prose & Poetry", marks: "40 Marks", topics: ["Extracts & Reference", "Short & Long Answers", "Central Idea of Poems"] }
      ],
      hindi: [
        { no: 1, unit: "खण्ड क", title: "गद्य साहित्य का इतिहास एवं पाठ (Prose)", marks: "20 Marks", topics: ["गद्यांश की व्याख्या", "प्रमुख लेखक व रचनाएँ"] },
        { no: 2, unit: "खण्ड ख", title: "पद्य साहित्य एवं काव्य सौन्दर्य (Poetry)", marks: "20 Marks", topics: ["पद्यांश व्याख्या", "रस, छन्द एवं अलंकार"] },
        { no: 3, unit: "खण्ड ग", title: "संस्कृत खण्ड एवं अनुवाद", marks: "14 Marks", topics: ["श्लोक अनुवाद", "संस्कृत प्रश्नोत्तर"] },
        { no: 4, unit: "खण्ड घ", title: "व्याकरण, पत्र लेखन एवं निबन्ध", marks: "16 Marks", topics: ["सन्धि व समास", "मुहावरे व लोकोक्तियाँ", "औपचारिक पत्र व निबन्ध"] }
      ],
      physics: this.chapters["11_physics"],
      chemistry: this.chapters["11_chemistry"],
      biology: this.chapters["11_biology"]
    };
    return templates[subjectId] || templates.science;
  }
};
