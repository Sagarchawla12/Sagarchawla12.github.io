const projects = [
  {
    "id": "bldg6571",
    "category": "management",
    "course": "BLDG 6571 · Project Management",
    "format": "Team coursework",
    "title": "Construction project management for affordable housing",
    "summary": "A delivery strategy, cost estimate, critical-path schedule and cash-flow forecast for a 110-unit residential building in Edmonton.",
    "tags": [
      "Construction management",
      "RSMeans",
      "Critical path",
      "Cash-flow forecasting"
    ],
    "image": "bldg6571-cost-estimate.webp",
    "alt": "Cost breakdown for the proposed CA$18.08 million guaranteed maximum price",
    "question": "How could the project team plan Building 2 of the Infinity residential development after delays on Building 1?",
    "method": "Our team used the drawings and scope to define trade packages and an 11-branch work breakdown structure. We used quantity takeoffs and RSMeans rates to estimate cost and productivity, calculated activity durations and float, and linked the resulting schedule to monthly spending and receipts.",
    "result": "We recommended construction management with a cost-plus fixed fee and a guaranteed maximum price (GMP). The modeled schedule was 307 working days, with roofing, interior fit-out and closeout among the activities on the critical path. The cash-flow forecast identified an early working-capital need of approximately CA$2.17 million under the assumed payment terms.",
    "metrics": [
      [
        "110 units",
        "Six-storey residential building"
      ],
      [
        "CA$18.08M",
        "Proposed GMP, including contingency and excluding GST"
      ],
      [
        "307 workdays",
        "Baseline schedule, December 2026 to March 2028"
      ],
      [
        "CA$2.17M",
        "Peak modeled cash shortfall"
      ]
    ],
    "detail": "The estimate covered architectural interiors and exteriors, site preparation and landscaping. The baseline assumed that structural, foundation and major mechanical, electrical and plumbing work had already been completed. The cash-flow model applied a one-month payment lag and 10% retainage up to the threshold specified in the report.",
    "stages": [
      [
        "Delivery and procurement",
        "Compared delivery methods, recommended a contract structure and outlined the bid documents and trade packages."
      ],
      [
        "Scope and cost estimating",
        "Organized the work by trade, took off quantities from the drawings and built a CA$17.22 million bid before the 5% contingency."
      ],
      [
        "Schedule and construction sequencing",
        "Linked 32 activities, calculated float and identified critical work from mobilization and roofing through fit-out, inspection and handover."
      ],
      [
        "Cash flow and risk",
        "Forecast monthly payments and expenses and identified early financing exposure, material lead times, winter conditions and trade coordination as planning priorities."
      ]
    ],
    "visual": "The cost breakdown shows how the team built the proposed GMP from direct work, indirect costs, the construction manager’s fee and contingency.",
    "figures": [
      {
        "label": "Cost estimate",
        "file": "bldg6571-cost-estimate.webp",
        "alt": "Direct costs of CA$12.14 million, indirect costs of CA$2.21 million, construction manager fee of CA$2.87 million and contingency of CA$0.86 million, for a proposed guaranteed maximum price of CA$18.08 million excluding GST."
      }
    ]
  },
  {
    "id": "composite-design",
    "category": "structures",
    "course": "MECH 530 · McGill University",
    "format": "Individual coursework",
    "title": "Composite laminate and sandwich structure design",
    "summary": "From single-ply material properties to laminate stiffness, first-ply failure and lightweight structural design.",
    "tags": [
      "Classical laminate theory",
      "Sandwich structures",
      "MATLAB"
    ],
    "image": "composite-sandwich-section.webp",
    "alt": "Sandwich cross-section showing mirrored composite face sheets around a honeycomb core",
    "question": "How can ply orientation, stacking sequence and core geometry be used to meet stiffness, strength and mass targets?",
    "method": "I carried single-ply material properties forward into classical laminate theory, recovered local stresses at ply surfaces, and compared Maximum Stress, Tsai–Wu and Hashin failure criteria. I then used the same workflow to screen candidate materials and layups against the design constraints.",
    "result": "Tsai–Wu gave the lowest predicted first-ply failure load for the skateboard. Among the pressure-vessel winding angles evaluated, ±54° gave the best result for the T300/N5208 laminate. A coreless Kevlar laminate met its prescribed stiffness target, and a symmetric AS4/PEEK sandwich layup met the bicycle handlebar’s minimum safety factor across both modeled load cases.",
    "metrics": [
      [
        "4.56 kN",
        "Skateboard first-ply failure load, Tsai–Wu"
      ],
      [
        "±54°",
        "Selected pressure-vessel winding angle"
      ],
      [
        "22.29 MPa",
        "Predicted first-ply failure pressure for the selected vessel layup"
      ],
      [
        "1.53",
        "Minimum calculated safety factor for the handlebar"
      ]
    ],
    "detail": "The selected handlebar section uses six plies on each side of a 30 mm honeycomb core. The calculated mass of the composite face sheets in the modeled section is 7.20 g. The failure criteria predict the onset of ply failure under the assumed loads.",
    "stages": [
      [
        "Orthotropic ply properties",
        "Calculated the elastic properties and stiffness of a unidirectional ply in its material axes."
      ],
      [
        "Off-axis ply response",
        "Transformed the ply properties to the laminate axes to account for fibre orientation."
      ],
      [
        "Laminate in-plane response",
        "Assembled the extensional stiffness matrix and used its inverse to relate in-plane loads to laminate strains."
      ],
      [
        "Sandwich skateboard bending",
        "Converted a central load on a simply supported sandwich model into a bending moment per unit width and evaluated the facing response."
      ],
      [
        "First-ply failure",
        "Compared Maximum Stress, Tsai–Wu and Hashin predictions at the ply surfaces to identify the governing load for the skateboard."
      ],
      [
        "Design trade-offs",
        "Screened winding angles for a pressure vessel, selected a Kevlar layup for a target stiffness, and evaluated a lightweight sandwich layup for a bicycle aero-handlebar."
      ]
    ],
    "visual": "Schematic of the modeled handlebar sandwich section. The composite face sheets are mirrored about the honeycomb core.",
    "figures": [
      {
        "label": "Handlebar sandwich section",
        "file": "composite-sandwich-section.webp",
        "alt": "Schematic cross-section labeling the upper and lower six-ply AS4/PEEK face sheets and the 30 mm honeycomb core"
      }
    ]
  },
  {
    id: "fuselage", category: "structures", course: "AER6611 · Polytechnique Montréal", format: "Team case study",
    title: "Pressurized fuselage structures", summary: "A finite-element comparison of circular and elliptical pressure shells.",
    tags: ["GFEM", "HyperMesh", "OptiStruct"],
    image: "fuselage-ellipse.webp", alt: "Finite-element displacement contour on a meshed elliptical fuselage segment",
    question: "How does changing a fuselage from circular to elliptical affect load distribution under cabin pressure?",
    method: "Our team built global finite-element models at three cross-section ratios (b/a = 1.00, 0.75 and 0.50). We tested skin and stringers, then added frames, then a floor. We checked the cylindrical reference against thin-shell theory and compared axial and hoop end loads in the central bays.",
    result: "The circular reference carried pressure with nearly uniform membrane loads. More elliptical sections showed stronger ovalisation and larger variations in end loads. Ring frames reduced this effect, and the floor helped redistribute load in the lower shell.",
    metrics: [["9", "Geometry and build-up combinations"], ["−1,644 → −665 lbf", "Peak axial compression at b/a = 0.50 when frames were added"]],
    detail: "The team ran nonlinear static analyses in OptiStruct and compared hoop end loads around Frame 4 and axial end loads in the central bays. In the b/a = 0.75 model, the floor beam changed the lower-shell load path while the ring frames supplied most of the resistance to ovalisation.",
    visual: "Choose a ratio to compare finite-element contour figures from the presentation.",
    figures: [
      { label: "b/a = 1.00", file: "fuselage-cylinder.webp", alt: "Displacement contour from the circular fuselage model" },
      { label: "b/a = 0.75", file: "fuselage-ellipse.webp", alt: "Displacement contour from the elliptical fuselage models" },
      { label: "b/a = 0.50", file: "fuselage-flat.webp", alt: "Displacement contour from the flatter elliptical fuselage models" }
    ]
  },
  {
    id: "lpu-training", category: "flight", course: "BTech Final Report · Lovely Professional University",
    title: "Prediction of Store Separation Trajectory and its Visualization",
    summary: "Undergraduate research at ADE–DRDO on computational modelling and comparison with experimental data.",
    image: "lpu-missile-surface-view.webp",
    href: "#lpu-report"
  },
  {
    id: "flight", category: "flight", course: "MECH 532 · McGill University", format: "Team project",
    title: "Boeing 747-400 flight performance", summary: "A phase-by-phase model of a long-haul flight, from runway to cruise and back.",
    tags: ["MATLAB", "Aircraft performance", "Stability"],
    alt: "Schematic altitude trace showing takeoff, climb, cruise, descent and landing",
    question: "How do mass, speed and altitude shape the performance of a Boeing 747-400 across a real route?",
    method: "Our team modeled takeoff, climb, cruise, descent and landing for a 747-400 with GE CF6 engines. The MATLAB workflow used standard atmosphere relations and updated aircraft mass as fuel was burned. We also examined runway friction and slope sensitivity and estimated longitudinal stability.",
    result: "The simulation exposed a mismatch between the assumed maximum takeoff mass and the modeled route. The calculated arrival mass exceeded the maximum landing weight, highlighting the importance of choosing an initial fuel load consistent with the mission.",
    metrics: [["6,514 km", "LH471 route distance used in the model"], ["35,000 ft", "Target cruise altitude"]],
    detail: "The climb calculation used separate speed schedules to 10,000 ft, 25,000 ft and cruise altitude. The cruise calculation marched forward in time and subtracted fuel burn from aircraft mass at each step. The runway sensitivity study varied surface friction and slope, and the stability analysis estimated the wing–tail downwash effect.",
    visual: "Play the schematic mission profile or select a phase to explore the analysis."
  },
  {
    id: "orbit", category: "flight", course: "MECH 542 · McGill University", format: "Individual project",
    title: "CubeSat orbital evolution", summary: "Tracking two spacecraft in near-circular low Earth orbits.",
    tags: ["Orbital mechanics", "Orbital elements", "J₂ perturbation"],
    alt: "Schematic of two inclined low Earth orbits",
    question: "How did the orbital elements of LASARSAT and CROCUBE change after launch?",
    method: "I reviewed time histories of orbital elements for LASARSAT (NORAD 62391) and CROCUBE (NORAD 62394), comparing inclination, eccentricity and the right ascension of the ascending node (RAAN).",
    result: "Both spacecraft followed similar near-circular orbits at roughly 45° inclination. The steady nodal drift and comparatively small inclination changes were consistent with the expected influence of Earth’s J₂ perturbation.",
    metrics: [["≈45°", "Orbital inclination"], ["2", "Spacecraft compared"]],
    detail: "Inclination measures the tilt of the orbital plane. RAAN locates where that plane crosses the equator northbound. Comparing those time histories showed that the planes changed orientation even as their tilt stayed nearly constant."
  },
  {
    id: "optics", category: "optics", course: "ECSE 527 Optical Engineering · McGill University", format: "Team project",
    title: "Automotive head-up display", summary: "Comparing optical layouts for a virtual image near the driver’s line of sight.",
    tags: ["CODE V", "Ray tracing", "Optical design"],
    alt: "Conceptual head-up display ray paths reflecting from optical elements",
    question: "How can a compact head-up display project an image at a long apparent distance while controlling aberrations across the field of view?",
    metrics: [["3.2 cycles/mm", "Estimated display Nyquist frequency"], ["−2%", "Combiner distortion at the 5° field edge"]],
    detail: "We tested on-axis, mid-field and edge-field positions at 486, 587 and 656 nm. The mirror-based design lost contrast around the estimated display resolution limit, while the combiner design resolved the display pixel across the tested field.",
    method: "We compared combiner and mirror-based optical layouts and assessed them in CODE V using spot diagrams, ray aberration, distortion and modulation transfer function (MTF). The project targeted an apparent image distance of at least 15–20 m.",
    result: "The final conventional combiner design produced smaller spot sizes than the display pixel across the tested fields. The report found approximately −2% distortion at the 5° field edge. The mirror-based layout showed more loss of image contrast at higher spatial frequencies."
  },
  {
    id: "carbon", category: "structures", course: "MECH 632 · McGill University", format: "Team literature study",
    title: "Carbon-fibre composites", summary: "A study of how carbon-fibre reinforcement affects stiffness, strength and fatigue.",
    tags: ["Composites", "Materials", "Fatigue"],
    image: "black-carbon-fibre.webp",
    alt: "Black carbon-fibre composite panel with a visible woven surface",
    visual: "Illustrative close-up of a woven carbon-fibre composite panel.",
    figures: [{ file: "black-carbon-fibre.webp", alt: "Close-up of the black weave and edge of a rigid carbon-fibre composite panel" }],
    question: "What makes carbon-fibre composites suitable for lightweight engineering structures?",
    detail: "The literature review considered tensile response and fatigue life together. Fibre orientation determines which load directions benefit most from the reinforcement, while the matrix and service conditions also affect how the composite performs over time.",
    method: "We reviewed carbon-fibre reinforcement across polymer and thermoplastic systems, considering tensile response, fatigue behaviour and how these properties influence applications in aerospace and other industries.",
    result: "The study connected the strength and stiffness benefits of lightweight reinforcement to design decisions about material system, fibre placement and the type of loading a part will see."
  },
  {
    id: "lca", category: "systems", course: "MECH 560 · McGill University", format: "Team project",
    title: "Turbomachinery lubrication life cycle", summary: "An environmental comparison of three lubrication layouts over a common service life.",
    tags: ["LCA", "Eco-design", "Monte Carlo"],
    alt: "Schematic cycle linking material, use and end-of-life stages",
    question: "How does the layout of a circulating lubrication system change its environmental impact?",
    method: "We compared three circulating lubrication systems across manufacturing, packaging, transportation, use and end of life. Each alternative provided the same lubrication service for 20 years.",
    result: "The decentralized system had the lowest modeled climate-change impact. The intermediate centralized system had a higher land-occupation impact than the traditional centralized system, showing that individual impact categories can rank the same alternatives differently.",
    metrics: [["20 years", "Functional unit"], ["3,000", "Monte Carlo iterations per system"]],
    detail: "Along with climate change, the assessment compared ecosystem quality, human health and resource impacts. We used mean simulation results for the comparison."
  },
  {
    id: "coffee", art: "lca", category: "systems", course: "MECH 560 · McGill University", format: "Team project",
    title: "Coffee maker eco-design", summary: "A product redesign based on materials, manufacturing, shipping and end of life.",
    tags: ["Sustainable Minds", "Eco-design", "Life cycle assessment"],
    image: "coffee-maker-concept.webp",
    alt: "Charcoal drip coffee maker with a glass carafe and metal trim",
    visual: "Illustrative render of a drip coffee maker concept.",
    figures: [{ file: "coffee-maker-concept.webp", alt: "Three-quarter view of a charcoal drip coffee maker concept with a glass carafe" }],
    question: "What combination of design changes would reduce the modeled environmental impact of a coffee maker?",
    method: "We modeled the reference product in Sustainable Minds, evaluated changes by life-cycle stage, and combined the selected changes into one redesign.",
    result: "The final design lowered modeled total impact and CO₂ emissions while also reducing product weight.",
    metrics: [["73.5%", "Lower modeled total environmental impact"], ["51%", "Lower modeled CO₂ emissions"], ["9%", "Lower product weight"]],
    detail: "The team explored recycled materials, revised manufacturing processes, a different shipping route and end-of-life improvements. The percentages compare the combined concept with the reference model under the report’s assumptions."
  }
];
