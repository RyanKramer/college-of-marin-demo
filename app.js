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
    heroCtaSecondary: "How to Apply",
    stat1Label: "Credit Students",
    stat2Label: "Degrees & Certificates",
    stat3Label: "Campuses",
    stat3Val: "Kentfield & Indian Valley",
    stat4Label: "CA Resident Tuition",
    artPill: "Spring & Summer 2027 Enrollment",
    artStatus: "Open Registration",
    artTitle: "Welcome to College of Marin",
    artDesc: "Spring 2027 weekday classes begin Tuesday, January 19. Whether you are starting college, transferring to a UC or CSU, or learning new career skills, here is where to begin.",
    artItem1: "WCAG 2.1 AA & DOJ Title II compliant by design",
    artItem2: "Bilingual English / Español pathways for Marin families",
    artItem3: "Department-friendly Drupal 10/11 editorial workflows",
    pathwaysKicker: "GET STARTED",
    pathwaysHeading: "Quick Student & Prospective Student Pathways",
    pathwaysIntro: "Select a pathway below to view step-by-step checklists, office hours, and key deadlines for Kentfield, Indian Valley, and online students.",
    pathApply: "Apply for Admission",
    pathAid: "Financial Aid & Scholarships",
    pathSchedule: "Class Schedule",
    pathCounseling: "Academic Counseling",
    programsKicker: "ACADEMICS & CAREER EDUCATION",
    programsHeading: "Academic Programs & Degrees Finder",
    programsIntro: "Filter College of Marin programs by award type, campus location, or keyword. Select any program to see its awards, campus, and official program page.",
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
    lblHours: "Enrollment Services (in person)",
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
    infoLead: "Have questions about UC/CSU transfer pathways, Career Education certificates, noncredit ESL classes, or financial aid? Send an inquiry to connect with an Outreach & Enrollment specialist.",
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
    footerDesc: "Kentfield Campus: 835 College Ave, Kentfield, CA 94904 · (415) 457-8811 · Indian Valley Campus: 1800 Ignacio Blvd, Novato, CA 94949 · (415) 883-2211",
    footerAccTitle: "Accessibility & Compliance",
    footerAccDesc: "Designed to WCAG 2.1 Level AA and DOJ Title II standards: semantic landmarks, keyboard-only navigation, verified contrast ratios, and bilingual EN/ES support.",
    footerProtoTitle: "Prepared by DynamicDuo LLC",
    navServices: "Student Services",
    navNews: "News",
    quickLinksLabel: "Quick links",
    qlApply: "Apply",
    qlApplyLong: "Apply for Admission",
    qlSchedule: "Class Schedule",
    qlScheduleLong: "Class Schedule Online",
    qlAid: "Financial Aid",
    searchToggle: "Search this site",
    siteSearchLabel: "Search programs, services, dates, and pages",
    siteSearchBtn: "Search",
    siteSearchClose: "Close",
    qsApply: "Apply for admission (free, online)",
    qsAid: "See financial aid and fee waiver options",
    qsSchedule: "Search the Spring 2027 class schedule",
    qsServices: "Find tutoring, counseling, and student support",
    artSource: "Start date from the College of Marin Spring 2027 Important Dates.",
    programsSampleNote: "Program names, awards, and campuses reflect College of Marin's published program list. Descriptions are illustrative concept copy.",
    servicesKicker: "STUDENT SERVICES",
    servicesHeading: "Support for Every Step of College",
    servicesIntro: "Find the office that can help, from your first counseling appointment to transfer planning. Each link opens the official College of Marin page in a new tab.",
    lblEsPhone: "Enrollment Services Phone",
    lblHoursIVC: "Enrollment Services (in person)",
    kentfieldHours: "Welcome Center, Mon–Thu 9 AM – 4 PM",
    ivcHours: "Building 27, Mon–Wed 9 AM – 4 PM",
    lblMap: "Maps",
    mapKentfield: "Kentfield campus map",
    mapIVC: "Indian Valley campus map",
    calendarNote: "Academic dates come from College of Marin's published Spring 2027 Important Dates and 2026–2027 Academic Calendar. Items marked “Sample event” are illustrative placeholders for this concept.",
    allEvents: "See all events on marin.edu",
    allDates: "Spring 2027 important dates",
    newsKicker: "NEWS & STORIES",
    newsHeading: "College of Marin News",
    newsIntro: "Stories published on marin.edu.",
    allNews: "See all news on marin.edu",
    footerLinksTitle: "Popular Links",
    footerCalendar: "Academic Calendar",
    footerDirectory: "Employee Directory",
    footerAda: "ADA Accessibility",
    footerTitleIX: "Discrimination, Harassment & Title IX"
  },
  es: {
    skip: "Saltar al contenido principal",
    protoBadge: "PROTOTIPO CONCEPTUAL",
    protoText: "Concepto ilustrativo preparado por DynamicDuo LLC para la RFP MCCD27-DWPS-02 — no es el sitio oficial de College of Marin.",
    protoTextShort: "Concepto de DynamicDuo LLC — no es el sitio oficial.",
    brandSub: "Distrito de Colegio Comunitario de Marin · Est. 1926",
    menuLabel: "Abrir o cerrar menú de navegación",
    menuText: "Menú",
    navPathways: "Comienza Aquí",
    navPrograms: "Programas y Títulos",
    navCampuses: "Campus",
    navCalendar: "Eventos y Calendario",
    navApply: "Pide Información",
    heroEyebrow: "AÑO CENTENARIO · 1926–2026 · SUEÑA. APRENDE. LOGRA.",
    heroHeading: "Un siglo de oportunidades en el corazón del Condado de Marin.",
    heroLead: "Transfiérete a universidades UC y CSU, inicia una carrera en salud o tecnología, o fortalece tu inglés y habilidades en Kentfield, Indian Valley y en línea.",
    heroCtaPrimary: "Explorar Programas y Títulos",
    heroCtaSecondary: "Cómo Solicitar Admisión",
    stat1Label: "Estudiantes con Crédito",
    stat2Label: "Títulos y Certificados",
    stat3Label: "Campus",
    stat3Val: "Kentfield e Indian Valley",
    stat4Label: "Matrícula Residentes CA",
    artPill: "Inscripción Primavera y Verano 2027",
    artStatus: "Registro Abierto",
    artTitle: "Bienvenido a College of Marin",
    artDesc: "Las clases entre semana de primavera 2027 comienzan el martes 19 de enero. Ya sea que empieces la universidad, te transfieras a una UC o CSU, o aprendas nuevas habilidades profesionales, aquí puedes comenzar.",
    artItem1: "Cumplimiento WCAG 2.1 AA y DOJ Título II desde el diseño",
    artItem2: "Rutas bilingües Inglés / Español para familias de Marin",
    artItem3: "Flujos editoriales en Drupal 10/11 para cada departamento",
    pathwaysKicker: "COMIENZA AQUÍ",
    pathwaysHeading: "Pasos Rápidos para Estudiantes y Nuevos Solicitantes",
    pathwaysIntro: "Selecciona una ruta para ver pasos claros, horarios de atención y fechas clave en Kentfield, Indian Valley y en línea.",
    pathApply: "Solicitar Admisión",
    pathAid: "Ayuda Financiera y Becas",
    pathSchedule: "Horario de Clases",
    pathCounseling: "Consejería Académica",
    programsKicker: "ACADÉMICOS Y EDUCACIÓN PROFESIONAL",
    programsHeading: "Buscador de Programas Académicos y Títulos",
    programsIntro: "Filtra los programas de College of Marin por tipo de título, campus o palabra clave. Selecciona cualquier programa para ver sus títulos, campus y página oficial.",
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
    lblHours: "Servicios de Inscripción (en persona)",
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
    infoLead: "¿Tienes preguntas sobre transferencia a UC/CSU, certificados técnicos, clases de ESL o ayuda financiera? Envía tu consulta a nuestro equipo de inscripción.",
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
    footerDesc: "Campus Kentfield: 835 College Ave, Kentfield, CA 94904 · (415) 457-8811 · Campus Indian Valley: 1800 Ignacio Blvd, Novato, CA 94949 · (415) 883-2211",
    footerAccTitle: "Accesibilidad y Cumplimiento",
    footerAccDesc: "Diseñado bajo estándares WCAG 2.1 Nivel AA y DOJ Título II: navegación por teclado, contraste verificado y soporte bilingüe EN/ES.",
    footerProtoTitle: "Preparado por DynamicDuo LLC",
    navServices: "Servicios Estudiantiles",
    navNews: "Noticias",
    quickLinksLabel: "Enlaces rápidos",
    qlApply: "Solicitar",
    qlApplyLong: "Solicitar Admisión",
    qlSchedule: "Horario de Clases",
    qlScheduleLong: "Horario de Clases en Línea",
    qlAid: "Ayuda Financiera",
    searchToggle: "Buscar en este sitio",
    siteSearchLabel: "Buscar programas, servicios, fechas y páginas",
    siteSearchBtn: "Buscar",
    siteSearchClose: "Cerrar",
    qsApply: "Solicitar admisión (gratis, en línea)",
    qsAid: "Ver ayuda financiera y exención de matrícula",
    qsSchedule: "Buscar el horario de clases de primavera 2027",
    qsServices: "Encontrar tutoría, consejería y apoyo estudiantil",
    artSource: "Fecha de inicio según las Fechas Importantes de primavera 2027 de College of Marin.",
    programsSampleNote: "Los nombres, títulos y campus de los programas reflejan la lista publicada por College of Marin. Las descripciones son texto ilustrativo del concepto.",
    servicesKicker: "SERVICIOS ESTUDIANTILES",
    servicesHeading: "Apoyo en Cada Paso de tu Educación",
    servicesIntro: "Encuentra la oficina que puede ayudarte, desde tu primera cita de consejería hasta la planificación de transferencia. Cada enlace abre la página oficial de College of Marin en una pestaña nueva.",
    lblEsPhone: "Teléfono de Servicios de Inscripción",
    lblHoursIVC: "Servicios de Inscripción (en persona)",
    kentfieldHours: "Welcome Center, lun–jue 9 AM – 4 PM",
    ivcHours: "Edificio 27, lun–mié 9 AM – 4 PM",
    lblMap: "Mapas",
    mapKentfield: "Mapa del campus Kentfield",
    mapIVC: "Mapa del campus Indian Valley",
    calendarNote: "Las fechas académicas provienen de las Fechas Importantes de primavera 2027 y del Calendario Académico 2026–2027 publicados por College of Marin. Los elementos marcados “Evento de muestra” son ejemplos ilustrativos de este concepto.",
    allEvents: "Ver todos los eventos en marin.edu",
    allDates: "Fechas importantes de primavera 2027",
    newsKicker: "NOTICIAS E HISTORIAS",
    newsHeading: "Noticias de College of Marin",
    newsIntro: "Historias recientes publicadas en marin.edu (en inglés).",
    allNews: "Ver todas las noticias en marin.edu",
    footerLinksTitle: "Enlaces Populares",
    footerCalendar: "Calendario Académico",
    footerDirectory: "Directorio de Empleados",
    footerAda: "Accesibilidad ADA",
    footerTitleIX: "Discriminación, Acoso y Título IX"
  }
};

const PATHWAYS = {
  apply: {
    title: "Apply for Admission in 4 Simple Steps",
    summary: "College of Marin is an open-access public community college. Credit and noncredit applications are free and processed online through CCCApply.",
    steps: [
      "Complete the free online application for admission and create your OpenCCC account.",
      "Watch for your Welcome Email with instructions to set up your MyCOM Student Portal account.",
      "Complete orientation and review English and math placement guidance.",
      "Meet with an academic counselor to build your Student Education Plan (SEP) and register for classes."
    ],
    office: "Enrollment Services · Welcome Center, Kentfield & Bldg. 27, Indian Valley",
    hours: "In person: Kentfield Mon–Thu 9 AM – 4 PM · Indian Valley Mon–Wed 9 AM – 4 PM · Phone (628) 234-8822.",
    ctaText: "Ask an Admissions Specialist",
    ctaTarget: "#request-info",
    linkText: "Apply for Admission on marin.edu",
    linkHref: "https://www1.marin.edu/apply",
    es: {
      title: "Solicita Admisión en 4 Pasos Sencillos",
      summary: "College of Marin es un colegio comunitario público de acceso abierto. Las solicitudes con y sin crédito son gratuitas y se procesan en línea a través de CCCApply.",
      steps: [
        "Completa la solicitud de admisión gratuita en línea y crea tu cuenta OpenCCC.",
        "Revisa tu correo de bienvenida con las instrucciones para configurar tu cuenta del portal estudiantil MyCOM.",
        "Completa la orientación y revisa la guía de ubicación de inglés y matemáticas.",
        "Reúnete con un consejero académico para crear tu Plan Educativo Estudiantil (SEP) y registrarte en clases."
      ],
      office: "Servicios de Inscripción · Welcome Center, Kentfield y Edif. 27, Indian Valley",
      hours: "En persona: Kentfield lun–jue 9 AM – 4 PM · Indian Valley lun–mié 9 AM – 4 PM · Teléfono (628) 234-8822.",
      ctaText: "Pregunta a un Especialista de Admisiones",
      linkText: "Solicitar admisión en marin.edu"
    }
  },
  aid: {
    title: "Financial Aid, Fee Waivers & Scholarships",
    summary: "Many students lower their costs with the California College Promise Grant (CCPG), which waives enrollment fees, along with Pell Grants, Cal Grants, and College of Marin scholarships.",
    steps: [
      "Submit the FAFSA (Federal School Code: 001178) or the California Dream Act Application (CADAA).",
      "Apply for the California College Promise Grant (CCPG) fee waiver, available in English and Spanish.",
      "Check your MyCOM Financial Aid dashboard for awards, required documents, and disbursement dates.",
      "Explore College of Marin scholarships through the online scholarship application."
    ],
    office: "Financial Aid · Enrollment Services",
    hours: "The priority Cal Grant deadline is March 2 · COM Federal School Code: 001178.",
    ctaText: "Request Financial Aid Guidance",
    ctaTarget: "#request-info",
    linkText: "Visit Financial Aid on marin.edu",
    linkHref: "https://es.marin.edu/financial-aid",
    es: {
      title: "Ayuda Financiera, Exención de Matrícula y Becas",
      summary: "Muchos estudiantes reducen sus costos con la Beca California College Promise Grant (CCPG), que exime las cuotas de inscripción, además de las becas Pell, Cal Grants y las becas de College of Marin.",
      steps: [
        "Presenta la FAFSA (código federal: 001178) o la Solicitud Dream Act de California (CADAA).",
        "Solicita la exención de matrícula California College Promise Grant (CCPG), disponible en inglés y español.",
        "Revisa tu panel de Ayuda Financiera en MyCOM para ver adjudicaciones, documentos requeridos y fechas de desembolso.",
        "Explora las becas de College of Marin mediante la solicitud de becas en línea."
      ],
      office: "Ayuda Financiera · Servicios de Inscripción",
      hours: "La fecha límite prioritaria de Cal Grant es el 2 de marzo · Código federal de COM: 001178.",
      ctaText: "Solicitar Orientación de Ayuda Financiera",
      linkText: "Visitar Ayuda Financiera en marin.edu"
    }
  },
  schedule: {
    title: "Search the Spring, Summer & Fall Class Schedule",
    summary: "Choose from in-person classes at Kentfield and Indian Valley, evening classes, or flexible online courses.",
    steps: [
      "Filter sections by campus (Kentfield, Indian Valley, Online), Zero-Textbook-Cost (ZTC), or evening and weekend times.",
      "Check prerequisites and transferability (UC, CSU, Cal-GETC) in each course listing.",
      "Use your MyCOM registration appointment to add classes or join a waitlist.",
      "Spring 2027 weekday classes begin Tuesday, January 19, 2027. Summer 2027 credit classes begin Monday, June 14, 2027."
    ],
    office: "Class Schedule Online · Zero-Textbook-Cost (ZTC) & Hybrid Options",
    hours: "See Spring and Summer 2027 Important Dates for add, drop, and refund deadlines.",
    ctaText: "Explore Academic Programs",
    ctaTarget: "#programs",
    linkText: "Open Class Schedule Online",
    linkHref: "https://netapps.marin.edu/Apps/Directory/ScheduleSearch.aspx",
    es: {
      title: "Busca el Horario de Clases de Primavera, Verano y Otoño",
      summary: "Elige entre clases presenciales en Kentfield e Indian Valley, clases nocturnas o cursos flexibles en línea.",
      steps: [
        "Filtra secciones por campus (Kentfield, Indian Valley, en línea), sin costo de libros (ZTC) u horarios nocturnos y de fin de semana.",
        "Revisa los prerrequisitos y la transferibilidad (UC, CSU, Cal-GETC) en cada curso.",
        "Usa tu cita de registro en MyCOM para agregar clases o unirte a una lista de espera.",
        "Las clases entre semana de primavera 2027 comienzan el martes 19 de enero de 2027. Las clases con crédito de verano 2027 comienzan el lunes 14 de junio de 2027."
      ],
      office: "Horario de Clases en Línea · Sin costo de libros (ZTC) y opciones híbridas",
      hours: "Consulta las Fechas Importantes de primavera y verano 2027 para los plazos de altas, bajas y reembolsos.",
      ctaText: "Explorar Programas Académicos",
      linkText: "Abrir Horario de Clases en Línea"
    }
  },
  counseling: {
    title: "Academic, Transfer & Career Counseling",
    summary: "Whether you are planning a UC or CSU transfer, entering Registered Nursing, or exploring a new career, COM counselors help you map every semester.",
    steps: [
      "Schedule a counseling appointment online through MyCOM or call (415) 485-9432.",
      "Explore Associate Degrees for Transfer (AA-T / AS-T) and UC and CSU transfer requirements.",
      "Connect with support programs such as EOPS, the Transfer Center, Veteran Services, and Student Accessibility Services (SAS).",
      "Review graduation petitions and transcript evaluations with a counselor."
    ],
    office: "Counseling Department",
    hours: "Hours: Monday–Friday, 9 AM – 4 PM.",
    ctaText: "Request a Counseling Intro",
    ctaTarget: "#request-info",
    linkText: "Visit Counseling on marin.edu",
    linkHref: "https://ss.marin.edu/counseling",
    es: {
      title: "Consejería Académica, de Transferencia y Profesional",
      summary: "Ya sea que planees transferirte a una UC o CSU, ingresar a Enfermería Registrada o explorar una nueva carrera, los consejeros de COM te ayudan a planificar cada semestre.",
      steps: [
        "Programa una cita de consejería en línea a través de MyCOM o llama al (415) 485-9432.",
        "Explora los Títulos de Asociado para Transferencia (AA-T / AS-T) y los requisitos de transferencia a UC y CSU.",
        "Conéctate con programas de apoyo como EOPS, el Centro de Transferencia, Servicios para Veteranos y Servicios de Accesibilidad Estudiantil (SAS).",
        "Revisa las solicitudes de graduación y evaluaciones de expedientes con un consejero."
      ],
      office: "Departamento de Consejería",
      hours: "Horario: lunes a viernes, 9 AM – 4 PM.",
      ctaText: "Solicitar una Introducción a Consejería",
      linkText: "Visitar Consejería en marin.edu"
    }
  }
};

const PROGRAMS = [
  {
    "title": "Registered Nursing",
    "award": "AS Degree",
    "category": "Career Education",
    "campuses": [
      "Kentfield"
    ],
    "url": "https://academics.marin.edu/program/ne",
    "summary": "Prepares students for entry into the nursing profession and for the NCLEX-RN licensure exam, with classroom, simulation, and clinical learning.",
    "es": "Prepara a los estudiantes para ingresar a la profesión de enfermería y para el examen de licencia NCLEX-RN, con aprendizaje en el aula, simulación y práctica clínica."
  },
  {
    "title": "Computer Science",
    "award": "AS Degree",
    "category": "Career Education",
    "campuses": [
      "Kentfield"
    ],
    "url": "https://academics.marin.edu/program/comp",
    "summary": "Programming, problem solving, and computer systems coursework that prepares students for software development, programming, and related technology careers.",
    "es": "Cursos de programación, resolución de problemas y sistemas informáticos que preparan a los estudiantes para el desarrollo de software y carreras tecnológicas relacionadas."
  },
  {
    "title": "Business",
    "award": "AS Degree / AS-T / Cert",
    "category": "Transfer Degrees",
    "campuses": [
      "Kentfield"
    ],
    "url": "https://academics.marin.edu/program/bus",
    "summary": "Business administration, accounting, entrepreneurship, hospitality management, and real estate, with transfer options to four-year business programs.",
    "es": "Administración de empresas, contabilidad, emprendimiento, gestión hotelera y bienes raíces, con opciones de transferencia a programas universitarios de negocios."
  },
  {
    "title": "Automotive Technology",
    "award": "AS Degree / Cert",
    "category": "Career Education",
    "campuses": [
      "Indian Valley"
    ],
    "url": "https://academics.marin.edu/program/auto",
    "summary": "Hands-on shop training at Indian Valley Campus covering diagnostics, repair, and maintenance for today's vehicles.",
    "es": "Capacitación práctica en el taller del campus Indian Valley sobre diagnóstico, reparación y mantenimiento de vehículos actuales."
  },
  {
    "title": "Early Childhood Education",
    "award": "AS Degree / Cert",
    "category": "Career Education",
    "campuses": [
      "Kentfield"
    ],
    "url": "https://academics.marin.edu/program/ece",
    "summary": "Prepares educators and caregivers to work with young children, with supervised practicum experience and pathways toward California child development permits.",
    "es": "Prepara a educadores y cuidadores para trabajar con niños pequeños, con prácticas supervisadas y rutas hacia los permisos de desarrollo infantil de California."
  },
  {
    "title": "Dental Assisting: Registered",
    "award": "AS Degree / Cert",
    "category": "Career Education",
    "campuses": [
      "Indian Valley"
    ],
    "url": "https://academics.marin.edu/program/dent",
    "summary": "Classroom instruction, laboratory training, and clinical experience in chairside assisting, dental radiology, infection control, and dental office procedures.",
    "es": "Instrucción en el aula, laboratorio y experiencia clínica en asistencia dental, radiología dental, control de infecciones y procedimientos de oficina dental."
  },
  {
    "title": "Biology",
    "award": "AS Degree / Cert",
    "category": "Career Education",
    "campuses": [
      "Kentfield"
    ],
    "url": "https://academics.marin.edu/program/biol",
    "summary": "The science of life, from cells and microbiology to ecology, preparing students for transfer and careers in research, education, healthcare, and biotechnology.",
    "es": "La ciencia de la vida, desde las células y la microbiología hasta la ecología, preparando a los estudiantes para la transferencia y carreras en investigación, educación, salud y biotecnología."
  },
  {
    "title": "Psychology",
    "award": "AA-T Transfer",
    "category": "Transfer Degrees",
    "campuses": [
      "Kentfield"
    ],
    "url": "https://academics.marin.edu/program/psy",
    "summary": "Associate in Arts for Transfer in Psychology, designed for students planning to transfer to a California State University psychology program.",
    "es": "Título de Asociado en Artes para Transferencia en Psicología, diseñado para estudiantes que planean transferirse a un programa de psicología de la Universidad Estatal de California."
  },
  {
    "title": "Multimedia Studies",
    "award": "AS Degree",
    "category": "Career Education",
    "campuses": [
      "Indian Valley"
    ],
    "url": "https://academics.marin.edu/program/mmst",
    "summary": "Project-based program for emerging digital artists covering graphic design, web design, game design, and video production.",
    "es": "Programa basado en proyectos para artistas digitales emergentes que abarca diseño gráfico, diseño web, diseño de videojuegos y producción de video."
  },
  {
    "title": "Medical Assisting",
    "award": "AS Degree / Cert",
    "category": "Career Education",
    "campuses": [
      "Indian Valley"
    ],
    "url": "https://academics.marin.edu/program/meda",
    "summary": "Clinical skills such as vital signs and assisting with procedures, plus administrative training in scheduling, billing and coding, and electronic health records.",
    "es": "Habilidades clínicas como signos vitales y asistencia en procedimientos, además de formación administrativa en programación de citas, facturación, codificación y expedientes médicos electrónicos."
  },
  {
    "title": "Environmental Science",
    "award": "Skill Certificate",
    "category": "Certificates",
    "campuses": [
      "Kentfield"
    ],
    "url": "https://academics.marin.edu/program/envs",
    "summary": "Skill certificate coursework exploring environmental systems and sustainability in the context of Marin's landscapes and ecosystems.",
    "es": "Certificado de habilidades que explora los sistemas ambientales y la sostenibilidad en el contexto de los paisajes y ecosistemas de Marin."
  },
  {
    "title": "English as a Second Language (ESL)",
    "award": "Noncredit & Credit",
    "category": "Noncredit & ESL",
    "campuses": [
      "Kentfield",
      "Indian Valley"
    ],
    "url": "http://esl.marin.edu",
    "summary": "English classes for speakers of other languages, from foundational literacy to academic and workplace English. See the ESL website for all ESL classes.",
    "es": "Clases de inglés para hablantes de otros idiomas, desde alfabetización básica hasta inglés académico y laboral. Visita el sitio web de ESL para ver todas las clases."
  },
  {
    "title": "Court Reporting",
    "award": "AS Degree",
    "category": "Career Education",
    "campuses": [
      "Indian Valley"
    ],
    "url": "https://academics.marin.edu/program/cour",
    "summary": "Recognized by the Court Reporters Board of California, this program trains verbatim reporters, stenocaptioners, and deposition reporters. COM is the only North Bay community college offering court reporting.",
    "es": "Reconocido por la Junta de Reporteros Judiciales de California, este programa forma reporteros textuales, estenocaptionistas y reporteros de deposiciones. COM es el único colegio comunitario del North Bay que ofrece reportería judicial."
  },
  {
    "title": "Fire Technology",
    "award": "AA Degree / Cert",
    "category": "Career Education",
    "campuses": [
      "Indian Valley"
    ],
    "url": "https://academics.marin.edu/program/fire",
    "summary": "Foundation for careers in emergency response, including firefighter, EMT, paramedic, and fire or police dispatcher pathways.",
    "es": "Base para carreras en respuesta a emergencias, incluyendo bombero, técnico de emergencias médicas, paramédico y despachador de bomberos o policía."
  },
  {
    "title": "Administration of Justice",
    "award": "AS Degree / AS-T / Cert",
    "category": "Transfer Degrees",
    "campuses": [
      "Indian Valley"
    ],
    "url": "https://academics.marin.edu/program/aj",
    "summary": "Study of the criminal justice system, law, and public safety, with transfer options and pathways toward justice and public-safety careers.",
    "es": "Estudio del sistema de justicia penal, el derecho y la seguridad pública, con opciones de transferencia y rutas hacia carreras de justicia y seguridad pública."
  }
];

const EVENTS = [
  {
    "id": "ev-1",
    "month": "Jan",
    "day": "19",
    "category": "Academic Deadlines",
    "campus": "Kentfield, Indian Valley & Online",
    "source": "official",
    "title": "Spring 2027 Weekday Classes Begin",
    "desc": "First day of weekday instruction for the Spring 2027 semester. Saturday classes begin January 16.",
    "es": {
      "title": "Comienzan las Clases Entre Semana de Primavera 2027",
      "desc": "Primer día de clases entre semana del semestre de primavera 2027. Las clases de sábado comienzan el 16 de enero.",
      "campus": "Kentfield, Indian Valley y en línea"
    }
  },
  {
    "id": "ev-2",
    "month": "Jan",
    "day": "29",
    "category": "Academic Deadlines",
    "campus": "All Campuses",
    "source": "official",
    "title": "Last Day to Qualify for Enrollment Fee Refund",
    "desc": "Last day to qualify for a refund of the enrollment fee and nonresident and international student tuition.",
    "es": {
      "title": "Último Día para Calificar para el Reembolso de la Cuota de Inscripción",
      "desc": "Último día para calificar para el reembolso de la cuota de inscripción y de la matrícula de estudiantes no residentes e internacionales.",
      "campus": "Todos los Campus"
    }
  },
  {
    "id": "ev-3",
    "month": "Feb",
    "day": "07",
    "category": "Academic Deadlines",
    "campus": "Online (MyCOM)",
    "source": "official",
    "title": "Last Day to Add Full-Term Classes (Online)",
    "desc": "Last day to add full-term Spring 2027 classes online. The in-person add deadline is Friday, February 5.",
    "es": {
      "title": "Último Día para Agregar Clases de Semestre Completo (en Línea)",
      "desc": "Último día para agregar en línea clases de semestre completo de primavera 2027. La fecha límite en persona es el viernes 5 de febrero.",
      "campus": "En línea (MyCOM)"
    }
  },
  {
    "id": "ev-4",
    "month": "Feb",
    "day": "18",
    "category": "Admissions & Aid",
    "campus": "Kentfield & Zoom",
    "source": "sample",
    "title": "Bilingual Financial Aid & FAFSA Workshop",
    "desc": "Sample event: hands-on FAFSA and California Dream Act filing help in English and Spanish ahead of the March 2 Cal Grant deadline.",
    "es": {
      "title": "Taller Bilingüe de Ayuda Financiera y FAFSA",
      "desc": "Evento de muestra: ayuda práctica para completar la FAFSA y la Solicitud Dream Act de California en inglés y español antes de la fecha límite de Cal Grant del 2 de marzo.",
      "campus": "Kentfield y Zoom"
    }
  },
  {
    "id": "ev-5",
    "month": "Mar",
    "day": "02",
    "category": "Admissions & Aid",
    "campus": "All Campuses",
    "source": "official",
    "title": "Cal Grant Priority Filing Deadline",
    "desc": "Priority deadline to submit the FAFSA or California Dream Act Application for Cal Grant consideration.",
    "es": {
      "title": "Fecha Límite Prioritaria de Cal Grant",
      "desc": "Fecha límite prioritaria para presentar la FAFSA o la Solicitud Dream Act de California para ser considerado para Cal Grant.",
      "campus": "Todos los Campus"
    }
  },
  {
    "id": "ev-6",
    "month": "Mar",
    "day": "14",
    "category": "Campus Events",
    "campus": "Indian Valley Campus (Novato)",
    "source": "sample",
    "title": "Indian Valley Career Education Open House",
    "desc": "Sample event: tour Automotive, Allied Health, and Fire Technology labs and the organic farm, with on-site registration help.",
    "es": {
      "title": "Jornada de Puertas Abiertas de Educación Profesional en Indian Valley",
      "desc": "Evento de muestra: recorre los laboratorios de Automotriz, Salud y Tecnología de Bomberos y la granja orgánica, con ayuda de registro en el lugar.",
      "campus": "Campus Indian Valley (Novato)"
    }
  },
  {
    "id": "ev-7",
    "month": "Mar",
    "day": "15",
    "category": "Academic Deadlines",
    "campus": "All Campuses",
    "source": "official",
    "title": "Spring Break Begins (No Classes Through March 20)",
    "desc": "No classes March 15–20. College offices remain open Monday through Friday.",
    "es": {
      "title": "Comienzan las Vacaciones de Primavera (Sin Clases Hasta el 20 de Marzo)",
      "desc": "No hay clases del 15 al 20 de marzo. Las oficinas del colegio permanecen abiertas de lunes a viernes.",
      "campus": "Todos los Campus"
    }
  },
  {
    "id": "ev-8",
    "month": "Apr",
    "day": "16",
    "category": "Academic Deadlines",
    "campus": "All Campuses",
    "source": "official",
    "title": "Last Day to Drop with a “W”",
    "desc": "Last day to withdraw from a Spring 2027 class with a “W” grade.",
    "es": {
      "title": "Último Día para Darse de Baja con una “W”",
      "desc": "Último día para retirarse de una clase de primavera 2027 con una calificación “W”.",
      "campus": "Todos los Campus"
    }
  },
  {
    "id": "ev-9",
    "month": "May",
    "day": "21",
    "category": "Campus Events",
    "campus": "Kentfield Campus",
    "source": "official",
    "title": "100th Commencement Ceremony",
    "desc": "Spring 2027 commencement, following final exams held May 17–21.",
    "es": {
      "title": "100.ª Ceremonia de Graduación",
      "desc": "Graduación de primavera 2027, después de los exámenes finales del 17 al 21 de mayo.",
      "campus": "Campus Kentfield"
    }
  }
];

const SERVICES = [
  { title: "Counseling", es: "Consejería", desc: "Academic, career, and transfer counseling appointments.", descEs: "Citas de consejería académica, profesional y de transferencia.", href: "https://ss.marin.edu/counseling" },
  { title: "Transfer Center", es: "Centro de Transferencia", desc: "Planning support for transfer to UC, CSU, and private universities.", descEs: "Apoyo para planificar la transferencia a UC, CSU y universidades privadas.", href: "https://ss.marin.edu/tcc" },
  { title: "Student Accessibility Services (SAS)", es: "Servicios de Accesibilidad Estudiantil (SAS)", desc: "Accommodations and support for students with disabilities.", descEs: "Adaptaciones y apoyo para estudiantes con discapacidades.", href: "https://ss.marin.edu/sas" },
  { title: "Tutoring & Labs", es: "Tutoría y Laboratorios", desc: "Tutoring and learning labs, including math, writing, and ESL labs.", descEs: "Tutoría y laboratorios de aprendizaje, incluidos matemáticas, escritura y ESL.", href: "https://ss.marin.edu/tutoring-labs" },
  { title: "Libraries", es: "Bibliotecas", desc: "Research help, course reserves, computers, and study space.", descEs: "Ayuda con investigación, reservas de cursos, computadoras y espacios de estudio.", href: "https://library.marin.edu" },
  { title: "EOPS & Student Support Programs", es: "EOPS y Programas de Apoyo Estudiantil", desc: "Extra support for eligible students, including books and counseling.", descEs: "Apoyo adicional para estudiantes elegibles, incluidos libros y consejería.", href: "http://ss.marin.edu/eops-calworks" },
  { title: "Veteran Services", es: "Servicios para Veteranos", desc: "Benefits certification and support for veterans and military families.", descEs: "Certificación de beneficios y apoyo para veteranos y familias militares.", href: "https://ss.marin.edu/veterans" },
  { title: "Career Services", es: "Servicios Profesionales", desc: "Career exploration, job search help, and career resources.", descEs: "Exploración de carreras, ayuda con la búsqueda de empleo y recursos profesionales.", href: "https://ss.marin.edu/career-services" },
  { title: "Student Health Services", es: "Servicios de Salud Estudiantil", desc: "Health services and wellness resources for students.", descEs: "Servicios de salud y recursos de bienestar para estudiantes.", href: "http://ss.marin.edu/health-services" },
  { title: "Welcome Center", es: "Welcome Center", desc: "A first stop for admissions, enrollment, and general questions.", descEs: "El primer lugar para admisiones, inscripción y preguntas generales.", href: "https://ss.marin.edu/welcome" },
  { title: "International Students", es: "Estudiantes Internacionales", desc: "Admissions and support for international students.", descEs: "Admisiones y apoyo para estudiantes internacionales.", href: "https://www1.marin.edu/international-students" },
  { title: "High School Programs", es: "Programas para Preparatoria", desc: "Dual enrollment and programs for high school students.", descEs: "Inscripción simultánea y programas para estudiantes de preparatoria.", href: "https://www1.marin.edu/high-school-programs" }
];

const PAGES = [
  { title: "Student Pathways: Apply, Financial Aid, Class Schedule, Counseling", es: "Pasos Estudiantiles: admisión, ayuda financiera, horario de clases, consejería", href: "#pathways", keywords: "apply admission enroll financial aid fafsa schedule counseling pathways" },
  { title: "Academic Programs & Degrees Finder", es: "Buscador de Programas Académicos y Títulos", href: "#programs", keywords: "programs degrees certificates majors finder" },
  { title: "Student Services", es: "Servicios Estudiantiles", href: "#services", keywords: "student services support" },
  { title: "Kentfield & Indian Valley Campuses", es: "Campus Kentfield e Indian Valley", href: "#campuses", keywords: "campus kentfield indian valley novato map directions phone hours" },
  { title: "Upcoming Dates & Campus Events", es: "Próximas Fechas y Eventos del Campus", href: "#calendar", keywords: "events calendar dates deadlines commencement spring break" },
  { title: "College of Marin News", es: "Noticias de College of Marin", href: "#news", keywords: "news stories" },
  { title: "Request Program & Admissions Information", es: "Solicitar Información de Programas y Admisiones", href: "#request-info", keywords: "contact request info question" },
  { title: "Apply for Admission (marin.edu)", es: "Solicitar Admisión (marin.edu)", href: "https://www1.marin.edu/apply", external: true, keywords: "apply application cccapply openccc admission" },
  { title: "MyCOM Student Portal", es: "Portal Estudiantil MyCOM", href: "https://mycom.marin.edu/", external: true, keywords: "mycom portal register login" },
  { title: "Class Schedule Online", es: "Horario de Clases en Línea", href: "https://netapps.marin.edu/Apps/Directory/ScheduleSearch.aspx", external: true, keywords: "class schedule search courses sections" }
];

const UI = {
  en: {
    campuses: "Campuses", units: "Units", viewDetails: "View Program Details", details: "details",
    showing: (a, b) => "Showing " + a + " of " + b + " academic programs",
    noPrograms: "No programs match your current filters. Try clearing your search or selecting “All Campuses & Online”.",
    showAll: (n) => "Show all " + n + " programs", showFewer: "Show fewer programs",
    awardType: "Award Type", campusModality: "Campuses / Modality", officialPage: "Official Program Page",
    viewOfficial: "View on academics.marin.edu", inquire: "Request Info About This Program", close: "Close",
    saveDate: "Save Date", saved: "Saved ✓", savedDates: (n) => "Saved dates: " + n,
    saveLabel: (t, on) => (on ? "Remove saved date: " : "Save date: ") + t,
    sample: "Sample event", official: "Official COM date",
    fixFollowing: "Please fix the following:", errName: "Please enter your full name.", errEmail: "Please enter a valid email address.", errType: "Please select your student pathway.",
    success: (name) => "Thank you, " + name + ". Your prototype inquiry was validated locally. In production, this submits securely to College of Marin Outreach & Enrollment Services.",
    searchPrompt: "Type a word to search programs, services, dates, and pages.",
    searchCount: (n, q) => n + (n === 1 ? " result" : " results") + " for “" + q + "”",
    searchNone: (q) => "No results for “" + q + "”. Try a different word, such as nursing, FAFSA, or tutoring.",
    typeProgram: "Program", typeService: "Student Service", typeEvent: "Date / Event", typePage: "Page",
    opensNew: "(opens marin.edu in a new tab)", newTab: "(opens in a new tab)",
    cat: { "Transfer Degrees": "Transfer Degrees", "Career Education": "Career Education", "Certificates": "Certificates", "Noncredit & ESL": "Noncredit & ESL" },
    evCat: { "Academic Deadlines": "Academic Deadlines", "Admissions & Aid": "Admissions & Aid", "Campus Events": "Campus Events", "Community & Arts": "Community & Arts" },
    campusName: { "Kentfield": "Kentfield", "Indian Valley": "Indian Valley", "Online": "Online" }
  },
  es: {
    campuses: "Campus", units: "Unidades", viewDetails: "Ver Detalles del Programa", details: "detalles",
    showing: (a, b) => "Mostrando " + a + " de " + b + " programas académicos",
    noPrograms: "Ningún programa coincide con tus filtros. Intenta borrar tu búsqueda o seleccionar “Todos los Campus y En Línea”.",
    showAll: (n) => "Mostrar los " + n + " programas", showFewer: "Mostrar menos programas",
    awardType: "Tipo de Título", campusModality: "Campus / Modalidad", officialPage: "Página Oficial del Programa",
    viewOfficial: "Ver en academics.marin.edu", inquire: "Solicitar Información Sobre Este Programa", close: "Cerrar",
    saveDate: "Guardar Fecha", saved: "Guardada ✓", savedDates: (n) => "Fechas guardadas: " + n,
    saveLabel: (t, on) => (on ? "Quitar fecha guardada: " : "Guardar fecha: ") + t,
    sample: "Evento de muestra", official: "Fecha oficial de COM",
    fixFollowing: "Por favor corrige lo siguiente:", errName: "Por favor escribe tu nombre completo.", errEmail: "Por favor escribe un correo electrónico válido.", errType: "Por favor selecciona tu ruta estudiantil.",
    success: (name) => "Gracias, " + name + ". Tu consulta de prototipo fue validada localmente. En producción, se enviaría de forma segura a los Servicios de Alcance e Inscripción de College of Marin.",
    searchPrompt: "Escribe una palabra para buscar programas, servicios, fechas y páginas.",
    searchCount: (n, q) => n + (n === 1 ? " resultado" : " resultados") + " para “" + q + "”",
    searchNone: (q) => "No hay resultados para “" + q + "”. Prueba otra palabra, como enfermería, FAFSA o tutoría.",
    typeProgram: "Programa", typeService: "Servicio Estudiantil", typeEvent: "Fecha / Evento", typePage: "Página",
    opensNew: "(abre marin.edu en una pestaña nueva)", newTab: "(se abre en una pestaña nueva)",
    cat: { "Transfer Degrees": "Títulos de Transferencia", "Career Education": "Educación Profesional", "Certificates": "Certificados", "Noncredit & ESL": "Sin Crédito y ESL" },
    evCat: { "Academic Deadlines": "Fechas Académicas", "Admissions & Aid": "Admisión y Ayuda", "Campus Events": "Eventos del Campus", "Community & Arts": "Comunidad y Artes" },
    campusName: { "Kentfield": "Kentfield", "Indian Valley": "Indian Valley", "Online": "En línea" }
  }
};

const AWARD_ES = {
  "AS Degree": "Título AS", "AS Degree / Cert": "Título AS / Certificado", "AS Degree / AS-T / Cert": "Título AS / AS-T / Certificado",
  "AA Degree / Cert": "Título AA / Certificado", "AA-T Transfer": "Transferencia AA-T", "Skill Certificate": "Certificado de Habilidades",
  "Noncredit & Credit": "Sin crédito y con crédito"
};

let currentLang = "en";
let activePathway = "apply";
let activeCategory = "all";
let activeEventCat = "all";
let showAllPrograms = false;
let lastDialogTrigger = null;
let formState = null; // remembers last form outcome so it can be re-rendered in the other language
const savedEventIds = new Set();
const MOBILE_PROGRAM_LIMIT = 6;

const t = () => UI[currentLang];
const isEs = () => currentLang === "es";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const isMobilePrograms = () => window.matchMedia("(max-width: 720px)").matches;
const campusList = (arr) => arr.map((c) => t().campusName[c] || c).join(" · ");

function applyLanguage(lang) {
  currentLang = lang === "es" ? "es" : "en";
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isMatch = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });
  renderPathway(activePathway);
  renderPrograms();
  renderEvents();
  renderServices();
  renderFormState();
  if (!document.getElementById("site-search-panel").hidden) runSiteSearch();
}

function localizedPathway(key) {
  const data = PATHWAYS[key];
  return isEs() && data.es ? Object.assign({}, data, data.es) : data;
}

function renderPathway(key) {
  activePathway = key;
  const data = localizedPathway(key);
  const panel = document.getElementById("panel-pathway");
  document.querySelectorAll(".pathway-tab").forEach((tab) => {
    const isMatch = tab.dataset.pathway === key;
    tab.classList.toggle("is-active", isMatch);
    tab.setAttribute("aria-selected", String(isMatch));
    tab.setAttribute("tabindex", isMatch ? "0" : "-1");
    if (isMatch) panel.setAttribute("aria-labelledby", tab.id);
  });

  panel.innerHTML =
    '<div class="pathway-panel-grid">' +
      "<div>" +
        "<h3>" + esc(data.title) + "</h3>" +
        "<p>" + esc(data.summary) + "</p>" +
        '<ol class="pathway-steps">' + data.steps.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>" +
      "</div>" +
      '<div class="pathway-sidebar">' +
        "<h4>" + esc(data.office) + "</h4>" +
        "<p>" + esc(data.hours) + "</p>" +
        '<a href="' + esc(data.ctaTarget) + '" class="btn btn-primary btn-full">' + esc(data.ctaText) + "</a>" +
        (data.linkHref ? '<a href="' + esc(data.linkHref) + '" class="pathway-ext-link" target="_blank" rel="noopener noreferrer">' + esc(data.linkText) + ' <span aria-hidden="true">↗</span><span class="sr-only"> ' + esc(t().newTab) + "</span></a>" : "") +
      "</div>" +
    "</div>";
}

function renderPrograms() {
  const query = norm(document.getElementById("program-search").value.trim());
  const campus = document.getElementById("campus-filter").value;
  const grid = document.getElementById("program-grid");
  const countEl = document.getElementById("program-count");
  const moreBtn = document.getElementById("show-more-programs");

  const filtered = PROGRAMS.filter((p) => {
    const catOk = activeCategory === "all" || p.category === activeCategory;
    const campusOk = campus === "all" || p.campuses.includes(campus);
    const hay = norm([p.title, p.award, p.category, p.summary, p.es, t().cat[p.category] || ""].join(" "));
    const queryOk = !query || hay.includes(query);
    return catOk && campusOk && queryOk;
  });

  countEl.textContent = t().showing(filtered.length, PROGRAMS.length);

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="results-meta">' + esc(t().noPrograms) + "</p>";
    moreBtn.hidden = true;
    return;
  }

  const limit = isMobilePrograms() && !showAllPrograms && !query ? MOBILE_PROGRAM_LIMIT : filtered.length;
  const visible = filtered.slice(0, limit);

  grid.innerHTML = visible
    .map((p) => {
      const summary = isEs() ? p.es : p.summary;
      return (
        '<article class="program-card">' +
          "<div>" +
            '<div class="program-badges">' +
              '<span class="badge-cat">' + esc(t().cat[p.category] || p.category) + "</span>" +
              '<span class="badge-award">' + esc(isEs() ? (AWARD_ES[p.award] || p.award) : p.award) + "</span>" +
            "</div>" +
            "<h3>" + esc(p.title) + "</h3>" +
            "<p>" + esc(summary) + "</p>" +
            '<p class="program-meta">' + esc(t().campuses) + ": " + esc(campusList(p.campuses)) + "</p>" +
          "</div>" +
          '<button type="button" class="program-card-btn" data-program-title="' + esc(p.title) + '">' +
            esc(t().viewDetails) + '<span class="sr-only">: ' + esc(p.title) + "</span>" +
          "</button>" +
        "</article>"
      );
    })
    .join("");

  grid.querySelectorAll(".program-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prog = PROGRAMS.find((item) => item.title === btn.dataset.programTitle);
      if (prog) openProgramDialog(prog, btn);
    });
  });

  const canToggle = isMobilePrograms() && !query && filtered.length > MOBILE_PROGRAM_LIMIT;
  moreBtn.hidden = !canToggle;
  moreBtn.textContent = showAllPrograms ? t().showFewer : t().showAll(filtered.length);
  moreBtn.setAttribute("aria-expanded", String(showAllPrograms));
}

function openProgramDialog(prog, trigger) {
  const dialog = document.getElementById("program-dialog");
  lastDialogTrigger = trigger || null;
  document.getElementById("dialog-award").textContent = (t().cat[prog.category] || prog.category) + " · " + (isEs() ? (AWARD_ES[prog.award] || prog.award) : prog.award);
  document.getElementById("dialog-title").textContent = prog.title;
  document.getElementById("dialog-summary").textContent = isEs() ? prog.es : prog.summary;
  document.getElementById("dialog-meta").innerHTML =
    "<div><dt>" + esc(t().awardType) + "</dt><dd>" + esc(isEs() ? (AWARD_ES[prog.award] || prog.award) : prog.award) + "</dd></div>" +
    "<div><dt>" + esc(t().campusModality) + "</dt><dd>" + esc(prog.campuses.map((c) => t().campusName[c] || c).join(", ")) + "</dd></div>" +
    "<div><dt>" + esc(t().officialPage) + '</dt><dd><a href="' + esc(prog.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t().viewOfficial) + ' <span aria-hidden="true">↗</span><span class="sr-only"> ' + esc(t().newTab) + "</span></a></dd></div>";
  document.getElementById("dialog-inquire").textContent = t().inquire;
  document.getElementById("dialog-close-2").textContent = t().close;
  const inquireBtn = document.getElementById("dialog-inquire");
  inquireBtn.onclick = () => {
    document.getElementById("req-program").value = prog.title + " (" + prog.award + ")";
    dialog.close();
    document.getElementById("request-info").scrollIntoView({ behavior: "smooth" });
    document.getElementById("req-name").focus({ preventScroll: true });
  };
  dialog.showModal();
}

function eventText(ev, field) {
  if (isEs() && ev.es && ev.es[field]) return ev.es[field];
  return ev[field];
}

function renderEvents() {
  const list = document.getElementById("event-list");
  const filtered = EVENTS.filter((ev) => activeEventCat === "all" || ev.category === activeEventCat);

  list.innerHTML = filtered
    .map((ev) => {
      const isSaved = savedEventIds.has(ev.id);
      const title = eventText(ev, "title");
      return (
        '<article class="event-card">' +
          '<div class="event-date-box" aria-hidden="true">' +
            '<span class="event-month">' + esc(ev.month) + "</span>" +
            '<span class="event-day">' + esc(ev.day) + "</span>" +
          "</div>" +
          '<div class="event-body">' +
            '<div class="program-badges">' +
              '<span class="badge-cat">' + esc(t().evCat[ev.category] || ev.category) + "</span>" +
              '<span class="badge-award">' + esc(eventText(ev, "campus")) + "</span>" +
              '<span class="badge-source ' + (ev.source === "sample" ? "is-sample" : "is-official") + '">' + esc(ev.source === "sample" ? t().sample : t().official) + "</span>" +
            "</div>" +
            "<h3>" + esc(title) + "</h3>" +
            '<p class="sr-only">' + esc(ev.month + " " + ev.day + ", 2027") + "</p>" +
            "<p>" + esc(eventText(ev, "desc")) + "</p>" +
          "</div>" +
          '<button type="button" class="event-save-btn" data-event-id="' + esc(ev.id) + '" aria-pressed="' + isSaved + '" aria-label="' + esc(t().saveLabel(title, isSaved)) + '">' +
            esc(isSaved ? t().saved : t().saveDate) +
          "</button>" +
        "</article>"
      );
    })
    .join("");

  document.getElementById("saved-events-status").textContent = t().savedDates(savedEventIds.size);

  list.querySelectorAll(".event-save-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.eventId;
      if (savedEventIds.has(id)) savedEventIds.delete(id);
      else savedEventIds.add(id);
      renderEvents();
      const again = list.querySelector('[data-event-id="' + id + '"]');
      if (again) again.focus();
    });
  });
}

function renderServices() {
  const grid = document.getElementById("service-grid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map((s) =>
    '<li class="service-card">' +
      '<h3><a href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer">' + esc(isEs() ? s.es : s.title) + ' <span aria-hidden="true" class="ext-icon">↗</span><span class="sr-only"> ' + esc(t().newTab) + "</span></a></h3>" +
      "<p>" + esc(isEs() ? s.descEs : s.desc) + "</p>" +
    "</li>"
  ).join("");
}

/* ---------- Site search ---------- */
function searchIndex() {
  const items = [];
  PROGRAMS.forEach((p) => items.push({ type: t().typeProgram, title: p.title, text: isEs() ? p.es : p.summary, href: "#programs", program: p, keywords: [p.award, p.category, p.es, p.summary].join(" ") }));
  SERVICES.forEach((s) => items.push({ type: t().typeService, title: isEs() ? s.es : s.title, text: isEs() ? s.descEs : s.desc, href: "#services", keywords: s.title + " " + s.es + " " + s.desc }));
  EVENTS.forEach((ev) => items.push({ type: t().typeEvent, title: eventText(ev, "title"), text: ev.month + " " + ev.day + ", 2027 · " + eventText(ev, "desc"), href: "#calendar", keywords: ev.title + " " + ev.desc }));
  PAGES.forEach((p) => items.push({ type: t().typePage, title: isEs() ? p.es : p.title, text: "", href: p.href, external: p.external, keywords: p.title + " " + p.es + " " + p.keywords }));
  return items;
}

function runSiteSearch() {
  const input = document.getElementById("site-search-input");
  const status = document.getElementById("site-search-status");
  const results = document.getElementById("site-search-results");
  const q = input.value.trim();
  if (!q) {
    status.textContent = t().searchPrompt;
    results.innerHTML = "";
    return;
  }
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const hits = searchIndex().filter((item) => {
    const hay = norm(item.title + " " + item.text + " " + item.keywords);
    return terms.every((term) => hay.includes(term));
  }).slice(0, 12);
  status.textContent = hits.length ? t().searchCount(hits.length, q) : t().searchNone(q);
  results.innerHTML = hits.map((h, i) =>
    '<li><a href="' + esc(h.href) + '" data-result-index="' + i + '"' + (h.external ? ' target="_blank" rel="noopener noreferrer"' : "") + (h.program ? ' data-program-title="' + esc(h.program.title) + '"' : "") + ">" +
      '<span class="result-type">' + esc(h.type) + "</span>" +
      '<span class="result-title">' + esc(h.title) + (h.external ? ' <span aria-hidden="true">↗</span><span class="sr-only"> ' + esc(t().opensNew) + "</span>" : "") + "</span>" +
      (h.text ? '<span class="result-text">' + esc(h.text) + "</span>" : "") +
    "</a></li>"
  ).join("");
  results.querySelectorAll("a[data-program-title]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const prog = PROGRAMS.find((p) => p.title === a.dataset.programTitle);
      closeSiteSearch(false);
      if (prog) {
        document.getElementById("programs").scrollIntoView({ behavior: "smooth" });
        openProgramDialog(prog, document.getElementById("search-toggle"));
      }
    });
  });
  results.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", () => closeSiteSearch(false));
  });
}

function openSiteSearch() {
  const panel = document.getElementById("site-search-panel");
  panel.hidden = false;
  document.getElementById("search-toggle").setAttribute("aria-expanded", "true");
  runSiteSearch();
  document.getElementById("site-search-input").focus();
}

function closeSiteSearch(returnFocus) {
  const panel = document.getElementById("site-search-panel");
  if (panel.hidden) return;
  panel.hidden = true;
  document.getElementById("search-toggle").setAttribute("aria-expanded", "false");
  if (returnFocus) document.getElementById("search-toggle").focus();
}

/* ---------- Form ---------- */
function renderFormState() {
  const errorBox = document.getElementById("form-error-summary");
  const successBox = document.getElementById("form-success");
  if (!formState) return;
  if (formState.kind === "error") {
    const msgs = formState.errors.map((k) => t()[k]);
    errorBox.innerHTML = "<strong>" + esc(t().fixFollowing) + "</strong><ul>" + formState.errors.map((k, i) => '<li><a href="#' + formState.fields[i] + '">' + esc(msgs[i]) + "</a></li>").join("") + "</ul>";
  } else if (formState.kind === "success") {
    successBox.textContent = t().success(formState.name);
  }
}

function setFieldError(id, hasError) {
  const el = document.getElementById(id);
  if (hasError) el.setAttribute("aria-invalid", "true");
  else el.removeAttribute("aria-invalid");
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle-btn");
  const primaryNav = document.getElementById("primary-nav");
  const closeNav = () => {
    navToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  };
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("is-open", !expanded);
    if (!expanded) closeSiteSearch(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      closeNav();
      navToggle.focus();
    }
    if (event.key === "Escape") closeSiteSearch(true);
  });
  primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

  // Site search
  document.getElementById("search-toggle").addEventListener("click", () => {
    const panel = document.getElementById("site-search-panel");
    if (panel.hidden) { closeNav(); openSiteSearch(); } else { closeSiteSearch(true); }
  });
  document.getElementById("site-search-close").addEventListener("click", () => closeSiteSearch(true));
  document.getElementById("site-search-form").addEventListener("submit", (e) => { e.preventDefault(); runSiteSearch(); });
  document.getElementById("site-search-input").addEventListener("input", runSiteSearch);

  // Language toggle
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Pathways
  const tabs = Array.from(document.querySelectorAll(".pathway-tab"));
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => renderPathway(tab.dataset.pathway));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        renderPathway(tabs[next].dataset.pathway);
        tabs[next].focus();
      }
    });
  });
  document.querySelectorAll("[data-pathway-jump]").forEach((a) => {
    a.addEventListener("click", () => renderPathway(a.dataset.pathwayJump));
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
  document.getElementById("show-more-programs").addEventListener("click", () => {
    showAllPrograms = !showAllPrograms;
    renderPrograms();
    if (!showAllPrograms) document.getElementById("programs").scrollIntoView({ behavior: "smooth" });
    document.getElementById("show-more-programs").focus({ preventScroll: true });
  });
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderPrograms, 150);
  });
  renderPrograms();
  renderServices();

  // Dialog close handlers
  const dialog = document.getElementById("program-dialog");
  document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
  document.getElementById("dialog-close-2").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (lastDialogTrigger && document.contains(lastDialogTrigger)) lastDialogTrigger.focus({ preventScroll: true });
  });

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

    const errors = [];
    const fields = [];
    const badName = !name;
    const badEmail = !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const badType = !type;
    if (badName) { errors.push("errName"); fields.push("req-name"); }
    if (badEmail) { errors.push("errEmail"); fields.push("req-email"); }
    if (badType) { errors.push("errType"); fields.push("req-type"); }
    setFieldError("req-name", badName);
    setFieldError("req-email", badEmail);
    setFieldError("req-type", badType);

    if (errors.length > 0) {
      successBox.hidden = true;
      errorBox.hidden = false;
      formState = { kind: "error", errors, fields };
      renderFormState();
      errorBox.focus();
      return;
    }

    errorBox.hidden = true;
    successBox.hidden = false;
    formState = { kind: "success", name };
    renderFormState();
    form.reset();
  });
  errorBox.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#req-']");
    if (a) {
      e.preventDefault();
      document.getElementById(a.getAttribute("href").slice(1)).focus();
    }
  });
});
