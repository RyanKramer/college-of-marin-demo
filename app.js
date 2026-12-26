/* College of Marin Concept Prototype — Interactive Pathways, Program Finder, Calendar & EN/ES Toggle */

const I18N = {
  en: {
    skip: "Skip to main content",
    protoBadge: "CONCEPT PROTOTYPE",
    protoText: "Illustrative redesign concept prepared by DynamicDuo LLC for RFP MCCD27-DWPS-02 — not the official College of Marin website.",
    protoTextShort: "Concept by DynamicDuo LLC — not the official site.",
    brandSub: "Marin Community College District · Est. 1926",
    menuLabel: "Toggle navigation menu",
    menuText: "Menu",
    navPathways: "Student Pathways",
    navPrograms: "Programs & Degrees",
    navCampuses: "Campuses",
    navCalendar: "Events & Calendar",
    navApply: "Request Info",
    heroEyebrow: "CENTENNIAL YEAR · 1926–2026 · DREAM. LEARN. ACHIEVE.",
    heroHeading: "A century of opportunity in the heart of Marin County.",
    heroLead: "Transfer to UC and CSU campuses, launch a high-demand career in healthcare or technology, or build foundational skills across our Kentfield, Indian Valley, and online programs.",
    heroCtaPrimary: "Explore Programs & Degrees",
    heroCtaSecondary: "Start Your Application",
    stat1Label: "Credit Students",
    stat2Label: "Degrees & Certificates",
    stat3Label: "Campuses",
    stat3Val: "Kentfield & Novato",
    stat4Label: "CA Resident Tuition",
    artPill: "Spring & Summer 2027 Enrollment",
    artStatus: "Open Registration",
    artTitle: "Two Campuses. One Unified Student Experience.",
    artDesc: "This redesign unifies academic programs, enrollment checklists, bilingual resources, and campus calendars into one accessible WCAG 2.1 AA experience — replacing fragmented subdomain navigation.",
    artItem1: "WCAG 2.1 AA & DOJ Title II compliant by design",
    artItem2: "Bilingual English / Español pathways for Marin families",
    artItem3: "Department-friendly Drupal 10/11 editorial workflows",
    pathwaysKicker: "GET STARTED",
    pathwaysHeading: "Quick Student & Prospective Student Pathways",
    pathwaysIntro: "Select a pathway below to view step-by-step checklists, office hours, and key deadlines for Kentfield, Indian Valley, and online students.",
    pathApply: "Apply for Admission",
    pathAid: "Financial Aid & Promise",
    pathSchedule: "Class Schedule",
    pathCounseling: "Academic Counseling",
    programsKicker: "ACADEMICS & CAREER EDUCATION",
    programsHeading: "Academic Programs & Degrees Finder",
    programsIntro: "Filter College of Marin programs by award type, campus location, or keyword. Select any program to inspect units, transfer pathways, and career outcomes.",
    searchLabel: "Search programs, careers, or departments",
    campusFilterLabel: "Campus / Modality",
    optAllCampuses: "All Campuses & Online",
    catAll: "All Programs",
    catTransfer: "Transfer Degrees (AA-T / AS-T)",
    catCareer: "Career Education",
    catCert: "Certificates",
    catEsl: "Noncredit & ESL",
    resetFilters: "Reset filters",
    campusesKicker: "LOCATIONS & STUDENT SERVICES",
    campusesHeading: "Kentfield & Indian Valley Campuses",
    campusesIntro: "Serving all of Marin County with two scenic campuses and flexible online instruction, supported by Student Accessibility Services (SAS) and bilingual enrollment teams.",
    mainCampusTag: "Main Campus",
    branchCampusTag: "North Marin Campus",
    kentfieldDesc: "Nestled near Mount Tamalpais along Corte Madera Creek, Kentfield is home to our Academic Center, Performing Arts, Science & Mathematics, Registered Nursing, Fusselman Hall, and the Learning Resources Center.",
    ivcDesc: "Set on 333 acres of coastal oak woodland in Novato, Indian Valley Campus anchors Career & Technical Education, Automotive Technology, Allied Health, the COM Organic Farm, Community Education, and the Miwok Aquatic & Fitness Center.",
    lblPhone: "Main Line",
    lblHours: "Enrollment Services",
    lblTransit: "Transit",
    calendarKicker: "ACADEMIC CALENDAR & CAMPUS LIFE",
    calendarHeading: "Upcoming Dates & Campus Events",
    calendarIntro: "Filter key 2027 academic deadlines, financial aid workshops, and community events. Save dates to your personal checklist for quick reference.",
    evAll: "All Dates",
    evDeadlines: "Academic Deadlines",
    evAid: "Admissions & Aid",
    evCampus: "Campus Events",
    evArts: "Community & Arts",
    infoKicker: "CONNECT WITH COLLEGE OF MARIN",
    infoHeading: "Request Program & Admissions Information",
    infoLead: "Have questions about UC/CSU transfer pathways, Career Education certificates, noncredit ESL classes, or the College of Marin Promise? Send an inquiry to connect with an Outreach & Enrollment specialist.",
    trust1: "Dedicated bilingual (English & Español) outreach staff",
    trust2: "Student Accessibility Services (SAS) accommodations available",
    trust3: "Free tuition eligibility review via California College Promise Grant",
    formProtoNote: "Prototype Notice: This form demonstrates accessible WCAG 2.1 AA client-side validation and confirmation flow. No personal data is transmitted externally.",
    formRequiredNote: "Fields marked with an asterisk (*) are required.",
    fldName: "Full Name",
    fldEmail: "Email Address",
    fldType: "Student Pathway",
    fldCampus: "Preferred Campus",
    fldProgram: "Program of Interest (optional)",
    fldNotes: "Questions or Academic Goals (optional)",
    btnSubmit: "Submit Information Request",
    footerDesc: "Kentfield Campus: 835 College Ave, Kentfield, CA 94904 · Indian Valley Campus: 1800 Ignacio Blvd, Novato, CA 94949.",
    footerAccTitle: "Accessibility & Compliance",
    footerAccDesc: "Built to WCAG 2.1 Level AA and DOJ Title II standards: semantic landmarks, keyboard-only navigation, verified contrast ratios, and bilingual EN/ES support.",
    footerProtoTitle: "Prepared by DynamicDuo LLC"
  },
  es: {
    skip: "Saltar al contenido principal",
    protoBadge: "PROTOTIPO CONCEPTUAL",
    protoText: "Concepto ilustrativo preparado por DynamicDuo LLC para la RFP MCCD27-DWPS-02 — no es el sitio oficial de College of Marin.",
    protoTextShort: "Concepto de DynamicDuo LLC — no es el sitio oficial.",
    brandSub: "Distrito de Colegio Comunitario de Marin · Est. 1926",
    menuLabel: "Abrir o cerrar menú de navegación",
    menuText: "Menú",
    navPathways: "Pasos Estudiantiles",
    navPrograms: "Programas y Títulos",
    navCampuses: "Campus",
    navCalendar: "Eventos y Calendario",
    navApply: "Solicitar Información",
    heroEyebrow: "AÑO CENTENARIO · 1926–2026 · SUEÑA. APRENDE. LOGRA.",
    heroHeading: "Un siglo de oportunidades en el corazón del Condado de Marin.",
    heroLead: "Transfiérete a universidades UC y CSU, inicia una carrera en salud o tecnología, o fortalece tu inglés y habilidades en Kentfield, Indian Valley y en línea.",
    heroCtaPrimary: "Explorar Programas y Títulos",
    heroCtaSecondary: "Comenzar Solicitud",
    stat1Label: "Estudiantes con Crédito",
    stat2Label: "Títulos y Certificados",
    stat3Label: "Campus",
    stat3Val: "Kentfield y Novato",
    stat4Label: "Matrícula Residentes CA",
    artPill: "Inscripción Primavera y Verano 2027",
    artStatus: "Registro Abierto",
    artTitle: "Dos Campus. Una Experiencia Estudiantil Unificada.",
    artDesc: "Este rediseño reúne programas académicos, listas de inscripción, recursos bilingües y calendarios en una sola plataforma accesible WCAG 2.1 AA.",
    artItem1: "Cumplimiento WCAG 2.1 AA y DOJ Título II desde el diseño",
    artItem2: "Rutas bilingües Inglés / Español para familias de Marin",
    artItem3: "Flujos editoriales en Drupal 10/11 para cada departamento",
    pathwaysKicker: "COMIENZA AQUÍ",
    pathwaysHeading: "Pasos Rápidos para Estudiantes y Nuevos Solicitantes",
    pathwaysIntro: "Selecciona una ruta para ver pasos claros, horarios de atención y fechas clave en Kentfield, Indian Valley y en línea.",
    pathApply: "Solicitar Admisión",
    pathAid: "Ayuda Financiera y Promise",
    pathSchedule: "Horario de Clases",
    pathCounseling: "Consejería Académica",
    programsKicker: "ACADÉMICOS Y EDUCACIÓN PROFESIONAL",
    programsHeading: "Buscador de Programas Académicos y Títulos",
    programsIntro: "Filtra los programas de College of Marin por tipo de título, campus o palabra clave. Haz clic en cualquier programa para ver unidades y salidas profesionales.",
    searchLabel: "Buscar programas, carreras o departamentos",
    campusFilterLabel: "Campus / Modalidad",
    optAllCampuses: "Todos los Campus y En Línea",
    catAll: "Todos los Programas",
    catTransfer: "Títulos de Transferencia (AA-T / AS-T)",
    catCareer: "Educación Profesional",
    catCert: "Certificados",
    catEsl: "Sin Crédito y ESL",
    resetFilters: "Restablecer filtros",
    campusesKicker: "UBICACIONES Y SERVICIOS",
    campusesHeading: "Campus Kentfield e Indian Valley",
    campusesIntro: "Sirviendo a todo el Condado de Marin con dos campus y clases en línea, con apoyo de Servicios de Accesibilidad Estudiantil (SAS) y personal bilingüe.",
    mainCampusTag: "Campus Principal",
    branchCampusTag: "Campus Norte de Marin",
    kentfieldDesc: "Cerca del Monte Tamalpais, Kentfield alberga el Centro Académico, Artes Escénicas, Ciencias y Matemáticas, Enfermería Registrada y el Centro de Recursos de Aprendizaje.",
    ivcDesc: "En 333 acres en Novato, Indian Valley Campus reúne Educación Técnica y Profesional, Tecnología Automotriz, Salud, la Granja Orgánica y el Centro Acuático Miwok.",
    lblPhone: "Teléfono Principal",
    lblHours: "Servicios de Inscripción",
    lblTransit: "Transporte",
    calendarKicker: "CALENDARIO ACADÉMICO Y VIDA ESTUDIANTIL",
    calendarHeading: "Próximas Fechas y Eventos del Campus",
    calendarIntro: "Filtra fechas límite de 2027, talleres de ayuda financiera y eventos comunitarios. Guarda fechas en tu lista personal.",
    evAll: "Todas las Fechas",
    evDeadlines: "Fechas Académicas",
    evAid: "Admisión y Ayuda",
    evCampus: "Eventos del Campus",
    evArts: "Comunidad y Artes",
    infoKicker: "CONECTA CON COLLEGE OF MARIN",
    infoHeading: "Solicitar Información de Programas y Admisiones",
    infoLead: "¿Tienes preguntas sobre transferencia a UC/CSU, certificados técnicos, clases gratuitas de ESL o COM Promise? Envía tu consulta a nuestro equipo de inscripción.",
    trust1: "Personal bilingüe (Inglés y Español) de orientación",
    trust2: "Adaptaciones disponibles mediante Servicios de Accesibilidad (SAS)",
    trust3: "Revisión de matrícula gratuita con California College Promise Grant",
    formProtoNote: "Aviso de Prototipo: Este formulario demuestra validación accesible WCAG 2.1 AA en el navegador. No se envían datos personales externamente.",
    formRequiredNote: "Los campos marcados con asterisco (*) son obligatorios.",
    fldName: "Nombre Completo",
    fldEmail: "Correo Electrónico",
    fldType: "Ruta Estudiantil",
    fldCampus: "Campus Preferido",
    fldProgram: "Programa de Interés (opcional)",
    fldNotes: "Preguntas o Metas Académicas (opcional)",
    btnSubmit: "Enviar Solicitud de Información",
    footerDesc: "Campus Kentfield: 835 College Ave, Kentfield, CA 94904 · Campus Indian Valley: 1800 Ignacio Blvd, Novato, CA 94949.",
    footerAccTitle: "Accesibilidad y Cumplimiento",
    footerAccDesc: "Diseñado bajo estándares WCAG 2.1 Nivel AA y DOJ Título II: navegación por teclado, contraste verificado y soporte bilingüe EN/ES.",
    footerProtoTitle: "Preparado por DynamicDuo LLC"
  }
};

const PATHWAYS = {
  apply: {
    title: "Apply for Admission in 4 Simple Steps",
    summary: "College of Marin is an open-access public community college. Credit and noncredit applications are free and processed online via OpenCCC.",
    steps: [
      "Create your free OpenCCC account and submit your College of Marin application (10–15 minutes).",
      "Receive your COM Student ID (M00#) and activate your MyCOM student portal within 24–48 hours.",
      "Complete Online Orientation and English/Math placement guidance inside MyCOM.",
      "Meet with an academic counselor to build your Student Education Plan (SEP) and register."
    ],
    office: "Enrollment Services · Student Services Center (Kentfield) & Bldg. 27 (IVC)",
    hours: "Mon–Thu 8:30 AM – 4:30 PM · Fri 8:30 AM – 12:00 PM · Bilingual walk-in help available.",
    ctaText: "Ask an Admissions Specialist",
    ctaTarget: "#request-info"
  },
  aid: {
    title: "Financial Aid, COM Promise & Free Tuition",
    summary: "Most Marin students qualify for tuition-free enrollment through the California College Promise Grant (CCPG), COM Promise, Pell Grants, or scholarships.",
    steps: [
      "Submit your 2026–2027 or 2027–2028 FAFSA (School Code: 001178) or California Dream Act Application (CADAA).",
      "First-time, full-time students automatically qualify for COM Promise fee waivers regardless of income.",
      "Check your MyCOM Financial Aid dashboard for grant awards, book vouchers, and EOPS/CARE support.",
      "Attend a free Kentfield, Novato, or Zoom Financial Aid lab for one-on-one bilingual filing assistance."
    ],
    office: "Financial Aid Office · Kentfield SSC Room 204 & Zoom Drop-In",
    hours: "Priority Cal Grant deadline: March 2, 2027 · COM Federal School Code: 001178.",
    ctaText: "Request Financial Aid Guidance",
    ctaTarget: "#request-info"
  },
  schedule: {
    title: "Search the Spring, Summer & Fall 2027 Class Schedule",
    summary: "Choose from in-person classes at Kentfield and Indian Valley, evening Career Education labs, or flexible asynchronous online courses.",
    steps: [
      "Filter sections by campus (Kentfield, Indian Valley, Online), Zero-Textbook-Cost (ZTC), or evening/weekend times.",
      "Check prerequisites and Transferability tags (UC, CSU, Cal-GETC) directly inside each course listing.",
      "Use your MyCOM registration appointment date to add classes or join automated waitlists.",
      "Noncredit ESL and Community Education classes offer open continuous enrollment all semester."
    ],
    office: "Schedule Highlights · Zero-Textbook-Cost (ZTC) & Hybrid Options",
    hours: "Spring 2027 classes begin January 25, 2027 · Summer 2027 schedule publishes April 2027.",
    ctaText: "Explore Academic Programs",
    ctaTarget: "#programs"
  },
  counseling: {
    title: "Academic, Transfer & Career Counseling",
    summary: "Whether you are planning a UC Berkeley or CSU transfer, entering Registered Nursing, or exploring a new career, COM counselors map every semester with you.",
    steps: [
      "Book a 30-minute comprehensive appointment or join 15-minute same-day drop-in counseling.",
      "Explore UC Transfer Admission Guarantee (TAG) and Associate Degrees for Transfer (AA-T / AS-T).",
      "Connect with specialized support programs: EOPS, Puente, Umoja, Veterans Resource Center, and SAS.",
      "Review graduation petitions and transcript evaluations online or in person at Kentfield or IVC."
    ],
    office: "Counseling Department · Kentfield SSC Room 206 & IVC Bldg. 27",
    hours: "In-person, phone, and Zoom appointments available Monday through Friday.",
    ctaText: "Request a Counseling Intro",
    ctaTarget: "#request-info"
  }
};

const PROGRAMS = [
  {
    title: "Registered Nursing",
    award: "AS Degree",
    category: "Career Education",
    campuses: ["Kentfield"],
    units: "72–76 units",
    pathway: "CA Board of Registered Nursing (NCLEX-RN) licensure",
    summary: "High-demand clinical nursing program with hospital rotations across Marin and the Bay Area, simulation labs, and strong NCLEX pass rates."
  },
  {
    title: "Computer Science",
    award: "AS-T Transfer",
    category: "Transfer Degrees",
    campuses: ["Kentfield", "Online"],
    units: "60 units",
    pathway: "Guaranteed CSU transfer & UC preparation",
    summary: "Foundations in C++, data structures, discrete math, and computer architecture tailored for Bay Area university transfer and software engineering."
  },
  {
    title: "Business Administration 2.0",
    award: "AS-T Transfer",
    category: "Transfer Degrees",
    campuses: ["Kentfield", "Indian Valley", "Online"],
    units: "60 units",
    pathway: "CSU transfer guarantee & UC Business prep",
    summary: "Financial and managerial accounting, economics, business law, and analytics preparing students for four-year business schools."
  },
  {
    title: "Automotive Technology",
    award: "AS Degree / Cert",
    category: "Career Education",
    campuses: ["Indian Valley"],
    units: "36–60 units",
    pathway: "ASE certification & EV/Hybrid diagnostics",
    summary: "Hands-on shop training at Indian Valley Campus covering diagnostics, hybrid/electric powertrains, brakes, and California Smog inspection."
  },
  {
    title: "Early Childhood Education",
    award: "AS-T Transfer",
    category: "Transfer Degrees",
    campuses: ["Kentfield", "Online"],
    units: "60 units",
    pathway: "CSU Child Development transfer & CA Permit",
    summary: "Prepares educators and site supervisors with supervised practicum hours and bilingual classroom strategies."
  },
  {
    title: "Dental Assisting (RDA)",
    award: "Certificate of Achievement",
    category: "Certificates",
    campuses: ["Indian Valley"],
    units: "31 units",
    pathway: "Registered Dental Assistant state exam",
    summary: "Accredited clinical certificate preparing students for chairside assisting, radiography, and Marin dental practices in one academic year."
  },
  {
    title: "Biology",
    award: "AS-T Transfer",
    category: "Transfer Degrees",
    campuses: ["Kentfield"],
    units: "60 units",
    pathway: "UC/CSU Biology, Pre-Med & Biotech transfer",
    summary: "Cell and molecular biology, ecology, and chemistry labs utilizing Kentfield's Science, Math & Nursing facility and Bolinas Marine Lab."
  },
  {
    title: "Psychology",
    award: "AA-T Transfer",
    category: "Transfer Degrees",
    campuses: ["Kentfield", "Online"],
    units: "60 units",
    pathway: "CSU guaranteed transfer & UC prep",
    summary: "Research methods, behavioral science, and developmental psychology with flexible hybrid and fully online options."
  },
  {
    title: "Multimedia Studies & UX Design",
    award: "AA Degree / Cert",
    category: "Career Education",
    campuses: ["Kentfield", "Online"],
    units: "24–60 units",
    pathway: "Digital design, web & media production",
    summary: "Portfolio-driven coursework in interactive web design, motion graphics, video production, and accessible user experience."
  },
  {
    title: "Medical Assisting",
    award: "Certificate of Achievement",
    category: "Certificates",
    campuses: ["Indian Valley"],
    units: "28 units",
    pathway: "Clinical & administrative healthcare careers",
    summary: "Fast-track training in clinical procedures, electronic health records, and patient intake with local Marin clinic externships."
  },
  {
    title: "Environmental Science",
    award: "AS-T Transfer",
    category: "Transfer Degrees",
    campuses: ["Kentfield", "Indian Valley"],
    units: "60 units",
    pathway: "UC/CSU Environmental & Sustainability transfer",
    summary: "Fieldwork across Marin's coastal ecosystems, watersheds, and the Indian Valley Organic Farm."
  },
  {
    title: "English as a Second Language (ESL)",
    award: "Free Noncredit",
    category: "Noncredit & ESL",
    campuses: ["Kentfield", "Indian Valley", "Online"],
    units: "0 units (Tuition-Free)",
    pathway: "Workplace English & credit transition",
    summary: "Tuition-free morning, evening, and online classes from foundational literacy to advanced academic and workplace English."
  },
  {
    title: "Court Reporting & Captioning",
    award: "Certificate of Achievement",
    category: "Certificates",
    campuses: ["Online", "Kentfield"],
    units: "42 units",
    pathway: "CA Certified Shorthand Reporter (CSR)",
    summary: "One of California's premier stenography and realtime captioning programs with flexible remote speed-building labs."
  },
  {
    title: "Fire Technology",
    award: "AS Degree / Cert",
    category: "Career Education",
    campuses: ["Indian Valley"],
    units: "30–60 units",
    pathway: "Marin County fire & emergency services",
    summary: "Fire prevention, incident command, and wildland-urban interface safety developed with Marin County fire agencies."
  },
  {
    title: "Administration of Justice",
    award: "AS-T Transfer",
    category: "Transfer Degrees",
    campuses: ["Kentfield", "Online"],
    units: "60 units",
    pathway: "CSU Criminal Justice transfer",
    summary: "Constitutional law, community policing, and restorative justice pathways for transfer or public-safety careers."
  }
];

const EVENTS = [
  {
    id: "ev-1",
    month: "Jan",
    day: "25",
    title: "Spring 2027 Semester Begins (Weekday Classes)",
    category: "Academic Deadlines",
    campus: "Kentfield & Indian Valley",
    desc: "First day of instruction for Spring 2027 credit and noncredit courses across both campuses and online."
  },
  {
    id: "ev-2",
    month: "Feb",
    day: "07",
    title: "Last Day to Add Classes & Drop for Full Refund",
    category: "Academic Deadlines",
    campus: "Online (MyCOM)",
    desc: "Deadline to enroll in full-term Spring 2027 classes with an add code or drop without transcript notation."
  },
  {
    id: "ev-3",
    month: "Feb",
    day: "18",
    title: "Bilingual Financial Aid & COM Promise Workshop",
    category: "Admissions & Aid",
    campus: "Kentfield SSC & Zoom",
    desc: "Hands-on FAFSA and California Dream Act filing help in English and Spanish ahead of the March 2 Cal Grant deadline."
  },
  {
    id: "ev-4",
    month: "Mar",
    day: "02",
    title: "Cal Grant & Priority Financial Aid Filing Deadline",
    category: "Admissions & Aid",
    campus: "All Campuses",
    desc: "Submit your 2027–2028 FAFSA or CADAA by 11:59 PM PT to maximize state grant eligibility."
  },
  {
    id: "ev-5",
    month: "Mar",
    day: "14",
    title: "IVC Career Education & Organic Farm Open House",
    category: "Campus Events",
    campus: "Indian Valley Campus (Novato)",
    desc: "Tour Automotive, Allied Health, Fire Tech labs, and the COM Organic Farm. Free family activities and on-site registration."
  },
  {
    id: "ev-6",
    month: "Apr",
    day: "08",
    title: "Centennial Lecture Series: Marin's Next 100 Years",
    category: "Community & Arts",
    campus: "Kentfield James Dunn Theatre",
    desc: "Faculty, alumni, and Marin community leaders celebrate College of Marin's centennial with live Q&A and ASL interpretation."
  },
  {
    id: "ev-7",
    month: "Apr",
    day: "19",
    title: "Summer 2027 Priority Registration Opens",
    category: "Academic Deadlines",
    campus: "Online (MyCOM)",
    desc: "Continuing and newly admitted students may view Summer 2027 registration appointments in MyCOM."
  },
  {
    id: "ev-8",
    month: "May",
    day: "28",
    title: "100th Annual Commencement Ceremony",
    category: "Campus Events",
    campus: "Kentfield Campus",
    desc: "Celebrating the Centennial Class of 2027 graduates, transfer scholars, and certificate recipients."
  }
];

let currentLang = "en";
let activePathway = "apply";
let activeCategory = "all";
let activeEventCat = "all";
const savedEventIds = new Set();

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isMatch = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });
}

function renderPathway(key) {
  activePathway = key;
  const data = PATHWAYS[key];
  const panel = document.getElementById("panel-pathway");
  document.querySelectorAll(".pathway-tab").forEach((tab) => {
    const isMatch = tab.dataset.pathway === key;
    tab.classList.toggle("is-active", isMatch);
    tab.setAttribute("aria-selected", String(isMatch));
    if (isMatch) panel.setAttribute("aria-labelledby", tab.id);
  });

  panel.innerHTML = `
    <div class="pathway-panel-grid">
      <div>
        <h3>${data.title}</h3>
        <p>${data.summary}</p>
        <ol class="pathway-steps">
          ${data.steps.map((s) => `<li>${s}</li>`).join("")}
        </ol>
      </div>
      <div class="pathway-sidebar">
        <h4>${data.office}</h4>
        <p>${data.hours}</p>
        <a href="${data.ctaTarget}" class="btn btn-primary btn-full">${data.ctaText}</a>
      </div>
    </div>
  `;
}

function renderPrograms() {
  const query = document.getElementById("program-search").value.trim().toLowerCase();
  const campus = document.getElementById("campus-filter").value;
  const grid = document.getElementById("program-grid");
  const countEl = document.getElementById("program-count");

  const filtered = PROGRAMS.filter((p) => {
    const catOk = activeCategory === "all" || p.category === activeCategory;
    const campusOk = campus === "all" || p.campuses.includes(campus);
    const queryOk =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.award.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.summary.toLowerCase().includes(query) ||
      p.pathway.toLowerCase().includes(query);
    return catOk && campusOk && queryOk;
  });

  countEl.textContent = `Showing ${filtered.length} of ${PROGRAMS.length} academic programs`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="results-meta">No programs match your current filters. Try clearing your search or selecting "All Campuses &amp; Online".</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p, idx) => `
      <article class="program-card">
        <div>
          <div class="program-badges">
            <span class="badge-cat">${p.category}</span>
            <span class="badge-award">${p.award}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <p class="program-meta">Campuses: ${p.campuses.join(" · ")} &nbsp;|&nbsp; ${p.units}</p>
        </div>
        <button type="button" class="program-card-btn" data-program-title="${p.title}">
          View Program Details
        </button>
      </article>
    `)
    .join("");

  grid.querySelectorAll(".program-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prog = PROGRAMS.find((item) => item.title === btn.dataset.programTitle);
      if (prog) openProgramDialog(prog);
    });
  });
}

function openProgramDialog(prog) {
  const dialog = document.getElementById("program-dialog");
  document.getElementById("dialog-award").textContent = `${prog.category} · ${prog.award}`;
  document.getElementById("dialog-title").textContent = prog.title;
  document.getElementById("dialog-summary").textContent = prog.summary;
  document.getElementById("dialog-meta").innerHTML = `
    <div><dt>Award Type</dt><dd>${prog.award}</dd></div>
    <div><dt>Typical Units</dt><dd>${prog.units}</dd></div>
    <div><dt>Campuses / Modality</dt><dd>${prog.campuses.join(", ")}</dd></div>
    <div><dt>Transfer / Career Outcome</dt><dd>${prog.pathway}</dd></div>
  `;
  const inquireBtn = document.getElementById("dialog-inquire");
  inquireBtn.onclick = () => {
    document.getElementById("req-program").value = `${prog.title} (${prog.award})`;
    dialog.close();
    document.getElementById("request-info").scrollIntoView({ behavior: "smooth" });
    document.getElementById("req-name").focus();
  };
  dialog.showModal();
}

function renderEvents() {
  const list = document.getElementById("event-list");
  const filtered = EVENTS.filter((ev) => activeEventCat === "all" || ev.category === activeEventCat);

  list.innerHTML = filtered
    .map((ev) => {
      const isSaved = savedEventIds.has(ev.id);
      return `
        <article class="event-card">
          <div class="event-date-box" aria-label="${ev.month} ${ev.day}, 2027">
            <span class="event-month">${ev.month}</span>
            <span class="event-day">${ev.day}</span>
          </div>
          <div class="event-body">
            <div class="program-badges">
              <span class="badge-cat">${ev.category}</span>
              <span class="badge-award">${ev.campus}</span>
            </div>
            <h3>${ev.title}</h3>
            <p>${ev.desc}</p>
          </div>
          <button type="button" class="event-save-btn" data-event-id="${ev.id}" aria-pressed="${isSaved}">
            ${isSaved ? "Saved ✓" : "Save Date"}
          </button>
        </article>
      `;
    })
    .join("");

  list.querySelectorAll(".event-save-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.eventId;
      if (savedEventIds.has(id)) savedEventIds.delete(id);
      else savedEventIds.add(id);
      document.getElementById("saved-events-status").textContent = `Saved dates: ${savedEventIds.size}`;
      renderEvents();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle-btn");
  const primaryNav = document.getElementById("primary-nav");
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("is-open", !expanded);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      navToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
      navToggle.focus();
    }
  });
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    });
  });

  // Language toggle
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Pathways
  document.querySelectorAll(".pathway-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderPathway(tab.dataset.pathway));
  });
  renderPathway("apply");

  // Program Finder
  document.getElementById("program-search").addEventListener("input", renderPrograms);
  document.getElementById("campus-filter").addEventListener("change", renderPrograms);
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.dataset.category;
      document.querySelectorAll(".filter-pill").forEach((p) => {
        const match = p === pill;
        p.classList.toggle("is-active", match);
        p.setAttribute("aria-pressed", String(match));
      });
      renderPrograms();
    });
  });
  document.getElementById("reset-program-filters").addEventListener("click", () => {
    document.getElementById("program-search").value = "";
    document.getElementById("campus-filter").value = "all";
    activeCategory = "all";
    document.querySelectorAll(".filter-pill").forEach((p) => {
      const match = p.dataset.category === "all";
      p.classList.toggle("is-active", match);
      p.setAttribute("aria-pressed", String(match));
    });
    renderPrograms();
  });
  renderPrograms();

  // Dialog close handlers
  const dialog = document.getElementById("program-dialog");
  document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
  document.getElementById("dialog-close-2").addEventListener("click", () => dialog.close());

  // Calendar filters
  document.querySelectorAll(".cal-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeEventCat = pill.dataset.eventCat;
      document.querySelectorAll(".cal-pill").forEach((p) => {
        const match = p === pill;
        p.classList.toggle("is-active", match);
        p.setAttribute("aria-pressed", String(match));
      });
      renderEvents();
    });
  });
  renderEvents();

  // Accessible Info Form
  const form = document.getElementById("info-form");
  const errorBox = document.getElementById("form-error-summary");
  const successBox = document.getElementById("form-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("req-name").value.trim();
    const email = document.getElementById("req-email").value.trim();
    const type = document.getElementById("req-type").value;
    const campus = document.getElementById("req-campus").value;
    const program = document.getElementById("req-program").value.trim();

    const errors = [];
    if (!name) errors.push("Please enter your full name.");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Please enter a valid email address.");
    if (!type) errors.push("Please select your student pathway.");

    if (errors.length > 0) {
      successBox.hidden = true;
      errorBox.hidden = false;
      errorBox.innerHTML = `<strong>Please fix the following:</strong><ul>${errors.map((err) => `<li>${err}</li>`).join("")}</ul>`;
      errorBox.focus?.();
      return;
    }

    errorBox.hidden = true;
    successBox.hidden = false;
    successBox.textContent = `Thank you, ${name}. Your prototype inquiry (${type} · ${campus}${program ? " · " + program : ""}) was validated locally. In production, this submits securely to College of Marin Outreach & Enrollment Services.`;
    form.reset();
  });
});
