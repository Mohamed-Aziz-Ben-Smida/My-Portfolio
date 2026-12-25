export type Lang = 'en' | 'fr';
export type ProjectCategory = 'all' | 'fullstack' | 'devops' | 'ai-data';

export interface LocalizedText {
  en: string;
  fr: string;
}

export interface VideoChapter {
  time: number;
  display: string;
  label: LocalizedText;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>[];
  year: string;
  context: LocalizedText;
  summary: LocalizedText;
  highlights: { en: string[]; fr: string[] };
  stack: string[];
  metricLabel?: LocalizedText;
  metricValue?: string;
  artwork: 'findme' | 'kalemni' | 'codzy' | 'codtech-store' | 'quant' | 'powerbi' | 'cv-module' | 'cipem' | 'orange';
  previewImage?: string;
  previewImageByLang?: Record<Lang, string>;
  videoSrc?: string;
  videoPoster?: string;
  videoDuration?: string;
  videoChapters?: VideoChapter[];
  galleryImages?: { src: string; caption: LocalizedText; interactive?: 'strategy-graph' | 'gitops-pipeline'; onlyLang?: Lang }[];
  featured?: boolean;
  liveNote?: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  period: LocalizedText;
  type: LocalizedText;
  bullets: { en: string[]; fr: string[] };
  stack: string[];
}

export interface DataCampCourse {
  id: string;
  title: string;
  hours: number;
  date: string;
}

export const PROFILE = {
  name: 'Mohamed Aziz Ben Smida',
  firstName: 'Mohamed Aziz',
  lastName: 'Ben Smida',
  email: 'azizmed.bensmida@gmail.com',
  phone: '+216 20 834 585',
  phoneHref: 'tel:+21620834585',
  linkedin: 'https://linkedin.com/in/mohamed-aziz-ben-smida',
  linkedinLabel: 'linkedin.com/in/mohamed-aziz-ben-smida',
  location: { en: 'La Goulette, Tunis, Tunisia', fr: 'La Goulette, Tunis, Tunisie' },
  availability: { en: 'Open to Tunisia, Europe & Remote', fr: 'Disponible Tunisie, Europe & Télétravail' },
  roles: {
    en: ['Full Stack Engineer', 'DevOps & GitOps Engineer', 'Applied AI Engineer'],
    fr: ['Ingénieur Full Stack', 'Ingénieur DevOps & GitOps', 'Ingénieur IA Appliquée'],
  },
  tagline: {
    en: 'Graduate Computer Science Engineer passionate about new technologies and innovation, rigorous, dynamic, and motivated. I bring solid skills in software development and data analysis gained through my academic training and professional internships. I aim to join a dynamic team where I can apply my knowledge, develop new skills, and actively contribute to high-impact technology projects.',
    fr: 'Ingénieur en informatique diplômé, passionné par les nouvelles technologies et l’innovation, je suis rigoureux, dynamique et motivé. Je possède des compétences solides en développement logiciel et en analyse de données, acquises lors de ma formation et de mes stages professionnels. Je souhaite rejoindre une équipe dynamique où je pourrai mettre à profit mes connaissances, développer de nouvelles compétences et contribuer activement à des projets à fort enjeu technologique.',
  },
  taglineParts: {
    en: [
      { text: 'Graduate Computer Science Engineer', highlight: true },
      { text: ' passionate about new technologies and innovation, ' },
      { text: 'rigorous, dynamic, and motivated', highlight: true },
      { text: '. I bring solid skills in ' },
      { text: 'software development', highlight: true },
      { text: ' and ' },
      { text: 'data analysis', highlight: true },
      { text: ' gained through my academic training and professional internships. I aim to join a dynamic team where I can apply my knowledge, develop new skills, and actively contribute to high-impact technology projects.' },
    ],
    fr: [
      { text: 'Ingénieur en informatique diplômé', highlight: true },
      { text: ', passionné par les nouvelles technologies et l’innovation, je suis ' },
      { text: 'rigoureux, dynamique et motivé', highlight: true },
      { text: '. Je possède des compétences solides en ' },
      { text: 'développement logiciel', highlight: true },
      { text: ' et en ' },
      { text: 'analyse de données', highlight: true },
      { text: ', acquises lors de ma formation et de mes stages professionnels. Je souhaite rejoindre une équipe dynamique où je pourrai mettre à profit mes connaissances, développer de nouvelles compétences et contribuer activement à des projets à fort enjeu technologique.' },
    ],
  },
  cvFiles: {
    enPhoto: '/cv/Mohamed_Aziz_Ben_Smida_CV_EN_Photo.pdf',
    enAts: '/cv/Mohamed_Aziz_Ben_Smida_CV_EN_NoPhoto.pdf',
    frPhoto: '/cv/Mohamed_Aziz_Ben_Smida_CV_FR_Photo.pdf',
    frAts: '/cv/Mohamed_Aziz_Ben_Smida_CV_FR_NoPhoto.pdf',
  },
  googleCloudBadgeUrl:
    'https://www.skills.google/public_profiles/4f55274a-eacd-4a1a-aa61-e080bc3f1a85/badges/30492918',
};

export const UI_COPY = {
  nav: {
    overview: { en: 'Overview', fr: 'Aperçu' },
    work: { en: 'Work', fr: 'Projets' },
    experience: { en: 'Experience', fr: 'Parcours' },
    credentials: { en: 'Credentials', fr: 'Certifications' },
    contact: { en: 'Contact', fr: 'Contact' },
    downloadCv: { en: 'Download CV', fr: 'Télécharger CV' },
    cvPhoto: { en: 'CV with Photo', fr: 'CV avec photo' },
    cvPhotoMeta: { en: 'PDF · Classic Format', fr: 'PDF · Format classique' },
    cvAts: { en: 'CV without Photo', fr: 'CV sans photo' },
    cvAtsMeta: { en: 'PDF · Text Only Format', fr: 'PDF · Format texte seul' },
  },
  hero: {
    exploreWork: { en: 'Explore Case Studies', fr: 'Explorer les projets' },
    getInTouch: { en: 'Get in Touch', fr: 'Me contacter' },
    tunisTime: { en: 'Tunis, TN', fr: 'Tunis, TN' },
    gradLabel: { en: 'Engineering Degree · ISAMM 2025', fr: 'Diplôme Ingénieur · ISAMM 2025' },
    scrollHint: { en: 'Scroll to explore', fr: 'Défiler pour explorer' },
  },
  bento: {
    eyebrow: { en: 'ENGINEERING SNAPSHOT', fr: 'APERÇU INGÉNIERIE' },
    title: { en: 'Technical overview', fr: 'Aperçu technique' },
    pillarTitle: { en: 'Three Core Pillars', fr: 'Trois Piliers Techniques' },
    pillars: [
      {
        icon: 'fa-solid fa-layer-group',
        label: { en: 'Full Stack Engineering', fr: 'Ingénierie Full Stack' },
        detail: { en: 'Angular 18, React, Spring Boot 3, FastAPI, Node.js, PostgreSQL, Supabase RLS.', fr: 'Angular 18, React, Spring Boot 3, FastAPI, Node.js, PostgreSQL, Supabase RLS.' },
        accent: 'amber',
      },
      {
        icon: 'fa-solid fa-dharmachakra',
        label: { en: 'DevOps & GitOps', fr: 'DevOps & GitOps' },
        detail: { en: 'Docker, Kubernetes (Ingress), ArgoCD, Jenkins, SonarQube, Nexus, Prometheus, Nginx.', fr: 'Docker, Kubernetes (Ingress), ArgoCD, Jenkins, SonarQube, Nexus, Prometheus, Nginx.' },
        accent: 'cyan',
      },
      {
        icon: 'fa-solid fa-wand-magic-sparkles',
        label: { en: 'Applied AI & Data', fr: 'IA Appliquée & Données' },
        detail: { en: 'Google Gemini API, OCR (EasyOCR, MuPDF, Tesseract), Power BI & DAX.', fr: 'Google Gemini API, OCR (EasyOCR, MuPDF, Tesseract), Power BI & DAX.' },
        accent: 'emerald',
      },
    ],
    stats: [
      { value: '4', label: { en: 'Internships Completed', fr: 'Stages réalisés' } },
      { value: '4+', label: { en: 'Shipped CODZY Products', fr: 'Produits CODZY livrés' } },
      { value: '37h', label: { en: 'DataCamp Power BI Track', fr: 'Formation Power BI DataCamp' } },
      { value: '2', label: { en: 'University Degrees (ISAMM)', fr: 'Diplômes universitaires' } },
    ],
    gitopsTitle: { en: 'Live Reference Pipeline (Find Me PFE)', fr: 'Pipeline CI/CD & GitOps (PFE Find Me)' },
    endorsementTag: { en: 'SIGNED ENDORSEMENT', fr: 'RECOMMANDATION SIGNÉE' },
    endorsementQuote: {
      en: '“Stands out through his intelligence, technical curiosity, analytical rigor, strong autonomy, and collaborative team spirit.”',
      fr: '« Se distingue par son intelligence, sa curiosité technique, sa capacité d’analyse ainsi que sa grande autonomie et son esprit d’équipe. »',
    },
    endorsementAuthor: 'Nada Aziz',
    endorsementLinkedin: 'https://www.linkedin.com/in/nada-aziz-9837a4168/',
    endorsementRole: { en: 'Technical Director · Digital Power Consulting', fr: 'Directrice Technique · Digital Power Consulting' },
    languagesLabel: { en: 'Languages', fr: 'Langues' },
    languages: {
      en: ['Arabic (Native)', 'French (Intermediate)', 'English (Intermediate)'],
      fr: ['Arabe (Maternel)', 'Français (Intermédiaire)', 'Anglais (Intermédiaire)'],
    },
  },
  work: {
    eyebrow: { en: 'SELECTED CASE STUDIES', fr: 'ÉTUDES DE CAS SÉLECTIONNÉES' },
    title: { en: 'Professional projects', fr: 'Projets professionnels' },
    subtitle: {
      en: 'Filter by discipline and open any card to inspect the architecture, verified stack, and engineering decisions.',
      fr: 'Filtrez par domaine et ouvrez chaque carte pour explorer l’architecture, la stack vérifiée et les choix techniques.',
    },
    filters: [
      { id: 'all' as ProjectCategory, label: { en: 'All Projects', fr: 'Tous' } },
      { id: 'fullstack' as ProjectCategory, label: { en: 'Full Stack', fr: 'Full Stack' } },
      { id: 'devops' as ProjectCategory, label: { en: 'DevOps & GitOps', fr: 'DevOps & GitOps' } },
      { id: 'ai-data' as ProjectCategory, label: { en: 'AI & Data', fr: 'IA & Données' } },
    ],
    viewCase: { en: 'Inspect Case Study', fr: 'Voir l’étude de cas' },
    modalStack: { en: 'Verified Tech Stack', fr: 'Stack Technique Vérifiée' },
    modalHighlights: { en: 'Key Engineering Highlights', fr: 'Points Clés d’Ingénierie' },
    modalClose: { en: 'Close', fr: 'Fermer' },
    modalPipeline: { en: 'CI/CD & GitOps Delivery Flow', fr: 'Flux de livraison CI/CD & GitOps' },
  },
  experience: {
    eyebrow: { en: 'CAREER TIMELINE', fr: 'PARCOURS PROFESSIONNEL' },
    title: { en: 'Professional experience', fr: 'Parcours professionnel' },
    subtitle: {
      en: 'Reverse chronological record aligned with signed internship certificates and the PFE recommendation letter.',
      fr: 'Historique antéchronologique aligné avec l’attestation de stage signée et la lettre de recommandation.',
    },
  },
  credentials: {
    eyebrow: { en: 'EDUCATION, CREDENTIALS & LEADERSHIP', fr: 'FORMATION, CERTIFICATIONS & VIE ASSOCIATIVE' },
    title: { en: 'Education and certifications', fr: 'Formation et certifications' },
    educationTitle: { en: 'Education', fr: 'Formation' },
    certsTitle: { en: 'Certifications & Badges', fr: 'Certifications & Badges' },
    leadershipTitle: { en: 'Leadership & Associations', fr: 'Vie Associative' },
    expandDatacamp: { en: 'Show all 12 verified Certificate IDs', fr: 'Afficher les 12 identifiants certifiés' },
    collapseDatacamp: { en: 'Hide Certificate IDs', fr: 'Masquer les identifiants' },
    verifyBadge: { en: 'Verify Badge', fr: 'Vérifier le badge' },
    linkedinNote: {
      en: 'Soft skills certificate archived for completeness (LinkedIn & Portfolio).',
      fr: 'Certificat soft skills conservé pour le portfolio & LinkedIn.',
    },
  },
  contact: {
    eyebrow: { en: 'LET’S BUILD TOGETHER', fr: 'TRAVAILLONS ENSEMBLE' },
    title: { en: 'Ready to join your engineering team', fr: 'Prêt à rejoindre votre équipe technique' },
    subtitle: {
      en: 'Seeking a Software Engineer role (Full Stack, DevOps/GitOps, or Applied AI) in Tunisia, Europe, or remote.',
      fr: 'À la recherche d’un poste d’Ingénieur Logiciel (Full Stack, DevOps/GitOps ou IA appliquée) en Tunisie, en Europe ou en télétravail.',
    },
    copyEmail: { en: 'Copy Email', fr: 'Copier l’email' },
    copied: { en: 'Email Copied!', fr: 'Email copié !' },
    footerNote: {
      en: 'Built with React, TypeScript, Tailwind CSS, Framer Motion & Lenis.',
      fr: 'Conçu avec React, TypeScript, Tailwind CSS, Framer Motion & Lenis.',
    },
  },
};

export interface TechItem {
  name: string;
  role: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  logo?: string;
  customLogo?: 'gemini' | 'powerbi' | 'talend' | 'nexus' | 'easyocr';
  darkInvert?: boolean;
}

export const TECH_STACK: TechItem[] = [
  { name: 'Angular 18', role: { en: 'Frontend', fr: 'Frontend' }, category: 'fullstack', logo: '/assets/tech/angular.svg' },
  { name: 'React', role: { en: 'Frontend', fr: 'Frontend' }, category: 'fullstack', logo: '/assets/tech/react.svg' },
  { name: 'JavaScript', role: { en: 'Language', fr: 'Langage' }, category: 'fullstack', logo: '/assets/tech/javascript.svg' },
  { name: 'Spring Boot 3', role: { en: 'Backend API', fr: 'API Backend' }, category: 'fullstack', logo: '/assets/tech/spring.svg' },
  { name: 'Java 17', role: { en: 'Language', fr: 'Langage' }, category: 'fullstack', logo: '/assets/tech/java.svg' },
  { name: 'FastAPI', role: { en: 'Python API', fr: 'API Python' }, category: 'fullstack', logo: '/assets/tech/fastapi.svg' },
  { name: 'Node.js', role: { en: 'Runtime', fr: 'Runtime' }, category: 'fullstack', logo: '/assets/tech/nodejs.svg' },
  { name: 'Express.js', role: { en: 'Backend', fr: 'Backend' }, category: 'fullstack', logo: '/assets/tech/express.svg', darkInvert: true },
  { name: 'Flask 3', role: { en: 'Web / API', fr: 'Web / API' }, category: 'fullstack', logo: '/assets/tech/flask.svg', darkInvert: true },
  { name: 'PostgreSQL', role: { en: 'Database', fr: 'Base SQL' }, category: 'fullstack', logo: '/assets/tech/postgresql.svg' },
  { name: 'Supabase', role: { en: 'BaaS & RLS', fr: 'BaaS & RLS' }, category: 'fullstack', logo: '/assets/tech/supabase.svg' },
  { name: 'MongoDB', role: { en: 'NoSQL', fr: 'NoSQL' }, category: 'fullstack', logo: '/assets/tech/mongodb.svg' },
  { name: 'MySQL', role: { en: 'Database', fr: 'Base SQL' }, category: 'fullstack', logo: '/assets/tech/mysql.svg' },
  { name: 'Three.js', role: { en: '3D WebGL', fr: '3D WebGL' }, category: 'fullstack', logo: '/assets/tech/threejs.svg', darkInvert: true },

  { name: 'Docker', role: { en: 'Containers', fr: 'Conteneurs' }, category: 'devops', logo: '/assets/tech/docker.svg' },
  { name: 'Kubernetes', role: { en: 'Orchestration', fr: 'Orchestration' }, category: 'devops', logo: '/assets/tech/kubernetes.svg' },
  { name: 'ArgoCD', role: { en: 'GitOps CD', fr: 'GitOps CD' }, category: 'devops', logo: '/assets/tech/argocd.svg' },
  { name: 'Jenkins', role: { en: 'CI Pipelines', fr: 'Pipelines CI' }, category: 'devops', logo: '/assets/tech/jenkins.svg' },
  { name: 'SonarQube', role: { en: 'Code Quality', fr: 'Qualité Code' }, category: 'devops', logo: '/assets/tech/sonarqube.svg' },
  { name: 'Nexus', role: { en: 'Artifacts', fr: 'Artefacts' }, category: 'devops', customLogo: 'nexus' },
  { name: 'Prometheus', role: { en: 'Monitoring', fr: 'Supervision' }, category: 'devops', logo: '/assets/tech/prometheus.svg' },
  { name: 'Nginx', role: { en: 'Reverse Proxy', fr: 'Reverse Proxy' }, category: 'devops', logo: '/assets/tech/nginx.svg' },
  { name: 'Netlify', role: { en: 'Edge Hosting', fr: 'Edge Hosting' }, category: 'devops', logo: '/assets/tech/netlify.svg' },
  { name: 'Git', role: { en: 'Versioning', fr: 'Versioning' }, category: 'devops', logo: '/assets/tech/git.svg' },
  { name: 'GitHub', role: { en: 'Code Host', fr: 'Dépôt Git' }, category: 'devops', logo: '/assets/tech/github.svg', darkInvert: true },
  { name: 'GitLab', role: { en: 'DevOps Git', fr: 'Git DevOps' }, category: 'devops', logo: '/assets/tech/gitlab.svg' },

  { name: 'Python', role: { en: 'AI & Data', fr: 'IA & Data' }, category: 'ai-data', logo: '/assets/tech/python.svg' },
  { name: 'Google Gemini', role: { en: 'LLM API', fr: 'API LLM' }, category: 'ai-data', customLogo: 'gemini' },
  { name: 'EasyOCR / MuPDF', role: { en: 'Doc Parsing', fr: 'OCR & PDF' }, category: 'ai-data', customLogo: 'easyocr' },
  { name: 'Streamlit', role: { en: 'AI Apps', fr: 'Apps IA' }, category: 'ai-data', logo: '/assets/tech/streamlit.svg' },
  { name: 'Jupyter', role: { en: 'Notebooks', fr: 'Notebooks' }, category: 'ai-data', logo: '/assets/tech/jupyter.svg' },
  { name: 'Power BI', role: { en: 'DAX & BI', fr: 'DAX & BI' }, category: 'ai-data', customLogo: 'powerbi' },
  { name: 'Talend', role: { en: 'ETL Pipelines', fr: 'Pipelines ETL' }, category: 'ai-data', customLogo: 'talend' },
  { name: 'SQL Server', role: { en: 'Data Warehouse', fr: 'Data Warehouse' }, category: 'ai-data', logo: '/assets/tech/microsoftsqlserver.svg' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'find-me',
    title: 'Find Me',
    subtitle: {
      en: 'Intelligent ESN Recruitment Platform & GitOps Pipeline',
      fr: 'Plateforme de Recrutement ESN & Pipeline GitOps',
    },
    category: ['fullstack', 'devops', 'ai-data'],
    year: '2025',
    context: { en: 'Engineering Thesis (PFE) · Digital Power Consulting', fr: 'PFE Cycle Ingénieur · Digital Power Consulting' },
    summary: {
      en: 'End to end recruitment platform connecting ESN recruiters with candidates, powered by OCR/LLM CV parsing, multilingual semantic matching, legal document validation, and automated Kubernetes delivery via ArgoCD.',
      fr: 'Plateforme intelligente mettant en relation recruteurs ESN et candidats, intégrant parsing CV OCR/LLM, matching sémantique multilingue, validation légale et déploiement GitOps sur Kubernetes via ArgoCD.',
    },
    highlights: {
      en: [
        'Automated CV parsing combining MuPDF & EasyOCR extraction with Google Gemini API semantic analysis and summarization.',
        'Multilingual embeddings & cosine similarity ranking engine matching candidate profiles with missions and job offers.',
        'Automatic identification and validation of French/Tunisian legal and administrative documents (KBIS, RNE).',
        'Jenkins CI/CD pipelines running builds, tests, SonarQube analysis, Docker builds, and Nexus artifact storage.',
        'ArgoCD GitOps continuous deployment into Kubernetes with Ingress routing and Prometheus performance monitoring.',
      ],
      fr: [
        'Parsing automatisé de CV combinant MuPDF & EasyOCR avec analyse sémantique et résumé via Google Gemini API.',
        'Moteur de recommandation par embeddings multilingues et similarité cosinus entre profils et missions.',
        'Identification et validation automatique de documents juridiques et administratifs (KBIS, RNE).',
        'Pipelines CI/CD Jenkins (build, tests, analyse qualité SonarQube, images Docker et stockage Nexus).',
        'Déploiement continu GitOps avec ArgoCD sous Kubernetes (Ingress) et supervision Prometheus.',
      ],
    },
    stack: ['Angular', 'Spring Boot', 'FastAPI', 'Python', 'PostgreSQL', 'Google Gemini API', 'EasyOCR', 'MuPDF', 'Jenkins', 'SonarQube', 'Nexus', 'Docker', 'Kubernetes', 'ArgoCD', 'Prometheus'],
    metricLabel: { en: 'Deployment Model', fr: 'Déploiement' },
    metricValue: 'GitOps · 10 Slides',
    artwork: 'findme',
    previewImage: '/assets/findme-opportunities.webp',
    galleryImages: [
      { src: '/assets/findme-opportunities.webp', caption: { en: 'Recommended Missions Feed & Split-Pane Details', fr: 'Flux d’Opportunités Recommandées & Détails' } },
      { src: '/assets/findme-offers.webp', caption: { en: 'Job Offers Browser, Filters & Required Skills (Angular / Spring)', fr: 'Catalogue d’Offres, Filtres & Compétences (Angular / Spring)' } },
      { src: '/assets/findme-missions.webp', caption: { en: 'Mission Publishing & Requirements Summary', fr: 'Publication de Mission & Récapitulatif' } },
      { src: '/assets/findme-tracking.webp', caption: { en: 'Candidate Application Tracking & Status KPIs', fr: 'Suivi des Candidatures & Indicateurs de Statut' } },
      { src: '/assets/findme-cv-start.webp', caption: { en: 'CV Builder Hub: PDF AI Import vs. Manual Editor', fr: 'Hub CV : Import IA PDF vs Éditeur Manuel' } },
      { src: '/assets/findme-cv-upload.webp', caption: { en: 'PDF Resume Upload for OCR + Gemini Parsing', fr: 'Import de CV PDF pour Parsing OCR + Gemini' } },
      { src: '/assets/findme-cv.webp', caption: { en: 'Generated Skills Dossier, Preview & PDF Export', fr: 'Dossier de Compétences Généré & Export PDF' } },
      { src: '/assets/findme-certs.webp', caption: { en: 'Diplomas & Certificates Upload Workflow', fr: 'Importation des Diplômes & Certificats' } },
      { src: '/assets/findme-admin.webp', caption: { en: 'ESN Admin Workspace & Role Management', fr: 'Espace Admin ESN & Gestion des Rôles' } },
      { src: '/assets/findme-opportunities.webp', interactive: 'gitops-pipeline', caption: { en: 'CI/CD & GitOps Delivery Pipeline (Jenkins · SonarQube · ArgoCD · K8s)', fr: 'Pipeline CI/CD & GitOps (Jenkins · SonarQube · ArgoCD · K8s)' } },
    ],
    featured: true,
    liveNote: { en: 'Signed DPC Attestation · 28 Jan – 28 Jul 2025', fr: 'Attestation DPC signée · 28 janv. – 28 juil. 2025' },
  },
  {
    id: 'kalemni',
    title: 'Kalemni',
    subtitle: {
      en: 'Privacy First Multi Product QR Alert Platform (FR / EN / AR)',
      fr: 'Plateforme d’Alerte QR Multi Produits Anonyme (FR / EN / AR)',
    },
    category: ['fullstack', 'devops'],
    year: '2025–2026',
    context: { en: 'CODZY Product · Full Stack & VPS Deployment', fr: 'Produit CODZY · Full Stack & Déploiement VPS' },
    summary: {
      en: 'Unified privacy preserving QR alert platform managing 5 smart products under 1 account (Object Stickers, Wallet/Keychains, SOS Bracelet, Pet Medal, Car Windshield) in FR, EN & RTL Arabic, with zero app install, masked phone numbers, live camera proof, GPS pins, Private PDF Vault, and Three.js 3D previews.',
      fr: 'Plateforme QR anonymisée réunissant 5 produits sous 1 compte unique (Stickers Objets, Carte/Porte clés, Bracelet SOS, Médaille Animal, Pare Brise Auto) en FR, EN et Arabe RTL, sans application ni exposition du numéro, avec photo caméra en direct, GPS, Coffret PDF Privé et aperçus 3D Three.js.',
    },
    highlights: {
      en: [
        '5 dynamic QR products under 1 account with tailored specs, dedicated alert forms, optional Public Notice toggle, and Private PDF Vault (scanned exclusively inside the owner space).',
        'Hexagonal Spring Boot 3.3 (Java 17) backend with Actuator health endpoints, Google OAuth2 sign in, and RFC 7807 structured error handling.',
        'Angular 18+ standalone client (OnPush, EN / FR / RTL Arabic) featuring interactive 3D sticker previews (Three.js), isolated scan simulator (/sticker), and live camera verification.',
        'Supabase / PostgreSQL schema secured with Row Level Security (RLS), masked WhatsApp/SMS alert logs (< 3s delivery), and automated Nginx VPS deployment.',
      ],
      fr: [
        '5 produits QR dynamiques sous 1 compte unique : fiches dédiées, formulaires d’alerte spécifiques, Notice Publique optionnelle et Coffret PDF Privé.',
        'Backend Spring Boot 3.3 (Java 17, architecture hexagonale) avec Actuator, authentification Google OAuth2 et gestion d’erreurs RFC 7807.',
        'Frontend Angular 18+ standalone (OnPush, EN / FR / Arabe RTL), aperçus 3D Three.js, simulateur de scan (/sticker) et vérification caméra en direct.',
        'Base Supabase / PostgreSQL sécurisée par RLS, journal d’alertes WhatsApp/SMS anonymisées (< 3 s) et déploiement VPS Nginx automatisé.',
      ],
    },
    stack: ['Angular 18', 'Spring Boot 3.3', 'Java 17', 'Three.js', 'Supabase (RLS)', 'PostgreSQL', 'Google OAuth2', 'Nginx', 'i18n FR/EN/AR'],
    metricLabel: { en: 'Platform Scope', fr: 'Portée' },
    metricValue: '5 QR Products · FR/EN',
    artwork: 'kalemni',
    previewImage: '/assets/kalemni-landing-en.webp',
    previewImageByLang: {
      en: '/assets/kalemni-landing-en.webp',
      fr: '/assets/kalemni-landing-fr.webp',
    },
    galleryImages: [
      // English set (7 slides)
      { onlyLang: 'en', src: '/assets/kalemni-landing-en.webp', caption: { en: 'Landing Hero: 5 Products · One Unified Account', fr: 'Accueil : 5 Produits · Un Compte Unifié' } },
      { onlyLang: 'en', src: '/assets/kalemni-products-en.webp', caption: { en: 'Interactive 5-Product QR Showcase (Light & Dark Stickers)', fr: 'Vitrine Interactive 5 Produits QR' } },
      { onlyLang: 'en', src: '/assets/kalemni-order-en.webp', caption: { en: 'Plans & Order: 3D SOS Bracelet & Live WhatsApp Preview', fr: 'Offres & Commande : Bracelet SOS 3D & WhatsApp' } },
      { onlyLang: 'en', src: '/assets/kalemni-sticker-en.webp', caption: { en: 'Live Windshield Scan Simulator & 4-Step Guide (/sticker)', fr: 'Simulateur de Scan Pare-Brise (/sticker)' } },
      { onlyLang: 'en', src: '/assets/kalemni-space-en.webp', caption: { en: 'Client QR Space: Active Tags & Live Editor', fr: 'Espace Client QR : Supports Actifs & Éditeur Live' } },
      { onlyLang: 'en', src: '/assets/kalemni-vault-en.webp', caption: { en: 'Private PDF Vault, Public Notice & Alerts Log', fr: 'Coffret PDF Privé, Notice Publique & Journal' } },
      { onlyLang: 'en', src: '/assets/kalemni-login-en.webp', caption: { en: 'Clean Auth Portal: Google OAuth2 & Email Sign-In', fr: 'Portail d’Authentification : Google OAuth2 & E-mail' } },
      // French set (7 slides)
      { onlyLang: 'fr', src: '/assets/kalemni-landing-fr.webp', caption: { en: 'Landing Hero (FR)', fr: 'Accueil : 5 Produits · Un Seul Compte Unifié' } },
      { onlyLang: 'fr', src: '/assets/kalemni-products-fr.webp', caption: { en: 'Interactive 5-Product QR Showcase (FR)', fr: 'Vitrine Interactive 5 Produits QR (Stickers Clair & Sombre)' } },
      { onlyLang: 'fr', src: '/assets/kalemni-order-fr.webp', caption: { en: 'Plans & Order (FR)', fr: 'Offres & Commande : Bracelet SOS 3D & Aperçu WhatsApp' } },
      { onlyLang: 'fr', src: '/assets/kalemni-sticker-fr.webp', caption: { en: 'Live Windshield Scan Simulator (FR)', fr: 'Simulateur de Scan Pare-Brise & Guide 4 Étapes (/sticker)' } },
      { onlyLang: 'fr', src: '/assets/kalemni-space-fr.webp', caption: { en: 'Client QR Space (FR)', fr: 'Espace Client QR : Gestion Multi-Supports & Éditeur Live' } },
      { onlyLang: 'fr', src: '/assets/kalemni-vault-fr.webp', caption: { en: 'Private PDF Vault & Alerts Log (FR)', fr: 'Coffret PDF Privé, Notice Publique & Journal des Alertes' } },
      { onlyLang: 'fr', src: '/assets/kalemni-login-fr.webp', caption: { en: 'Clean Auth Portal (FR)', fr: 'Portail d’Authentification : Google OAuth2 & E-mail' } },
    ],
    featured: true,
  },
  {
    id: 'codzy',
    title: 'CodLearn',
    subtitle: {
      en: 'Gamified EdTech & Interactive System Design Platform',
      fr: 'Plateforme EdTech Gamifiée & System Design Interactif',
    },
    category: ['fullstack'],
    year: '2025–2026',
    context: { en: 'CODZY Product · EdTech Full Stack', fr: 'Produit CODZY · EdTech Full Stack' },
    summary: {
      en: 'Gamified learning platform for Tunisian high school students (2nd, 3rd & Bac tracks) combining Derja lessons, story quests, a zero install multi language compiler (Python 3.12, Tunisian Algo + TDO, Web, MySQL & PHP), a 100% localStorage SQL viewer, and a 40 lesson interactive System Design simulator.',
      fr: 'Plateforme d’apprentissage gamifiée pour les lycéens tunisiens (2e, 3e et Bac) réunissant cours en derja, quêtes interactives, compilateur multi langages sans installation (Python 3.12, Algo tunisien + TDO, Web, MySQL et PHP), visualiseur SQL 100% localStorage et simulateur System Design de 40 leçons.',
    },
    highlights: {
      en: [
        '40 lesson interactive System Design simulator across 9 modules (Core Concepts to Application Security) with animated traffic flows, CPU bars, P95 latency indicators, Replay/Pause, zoom, and Freestyle mode.',
        'Zero install online compiler supporting Python 3.12, Tunisian Algorithme notation (with TDO table helper & keyword quick insert bar), HTML/CSS/JS, and MySQL/PHP backed by a 100% client side localStorage SQL viewer.',
        'Gamified Tunisian curriculum across 2nd, 3rd & Bac CS/Tech tracks: story quests (Karmoussa) with step by step runner and hints (0/3), XP & stars, daily streaks, mentor cards, chapter quizzes, and 11 exam style challenges.',
        'Spring Boot 3.4.5 REST API (Spring Security, JWT, Google/Microsoft OAuth2, SSE real time sync), Angular 18 standalone frontend (OnPush, SCSS tokens), and PostgreSQL / Supabase persistence.',
      ],
      fr: [
        'Simulateur System Design interactif de 40 leçons sur 9 modules (Core Concepts à Application Security) avec flux animés, barres CPU, latence P95, Replay/Pause, zoom et mode Freestyle.',
        'Compilateur en ligne sans installation (Python 3.12, notation Algorithme tunisienne + table TDO, HTML/CSS/JS, MySQL/PHP) adossé à un visualiseur SQL 100% localStorage.',
        'Parcours tunisien gamifié (2e, 3e et Bac Info/Tech) : quêtes interactives (Karmoussa) pas à pas avec indices (0/3), XP et étoiles, séries quotidiennes, mentor, quiz et 11 défis style examen.',
        'API REST Spring Boot 3.4.5 (Spring Security, JWT, OAuth2 Google/Microsoft, synchro SSE temps réel), frontend Angular 18 standalone (OnPush, tokens SCSS) et PostgreSQL / Supabase.',
      ],
    },
    stack: ['Angular 18', 'Spring Boot 3.4', 'Java 17', 'PostgreSQL', 'Supabase', 'Python 3.12', 'System Design', 'JWT', 'OAuth2', 'SSE'],
    metricLabel: { en: 'Interactive Scope', fr: 'Contenu' },
    metricValue: '40 SD Lessons · 5 Langs',
    artwork: 'codzy',
    previewImage: '/assets/codzy-system-design.webp',
    galleryImages: [
      { src: '/assets/codzy-system-design.webp', caption: { en: 'Interactive System Design Simulator: 40 Lessons, 9 Modules (Load Balancing & Health Checks)', fr: 'Simulateur System Design Interactif : 40 Leçons, 9 Modules (Load Balancing & Health Checks)' } },
      { src: '/assets/codzy-dashboard.webp', caption: { en: 'Student Dashboard: Daily Streak, Challenge & Tunisian Track Selector', fr: 'Tableau de Bord Élève : Série Quotidienne, Défi & Filières Tunisiennes' } },
      { src: '/assets/codzy-compiler.webp', caption: { en: 'Multi-Language Online Compiler: Python, Tunisian Algo (+ TDO), Web, MySQL & PHP', fr: 'Compilateur Multi-Langages : Python, Algo Tunisien (+ TDO), Web, MySQL & PHP' } },
      { src: '/assets/codzy-sql-viewer.webp', caption: { en: 'Client-Side SQL Database Viewer (100% localStorage, Seeded Demo Tables)', fr: 'Visualiseur SQL Client-Side (100% localStorage, Tables de Démo)' } },
      { src: '/assets/codzy-lesson.webp', caption: { en: 'Split-Screen Interactive Lesson (Tunisian Derja + Live Python/Algo Editor)', fr: 'Leçon Interactive Split-Screen (Derja Tunisienne + Éditeur Python/Algo)' } },
      { src: '/assets/codzy-chapter.webp', caption: { en: 'Chapter Detail: Lessons, Mentor Card, Random Quiz & 11 Exam Challenges', fr: 'Détail de Chapitre : Leçons, Mentor, Quiz Aléatoire & 11 Défis Examen' } },
      { src: '/assets/codzy-quest-path.webp', caption: { en: 'Gamified Story Quest Map: Karmoussa Chapter 1 (XP & Star Progression)', fr: 'Carte de Quêtes Gamifiée : Chapitre 1 Karmoussa (XP & Étoiles)' } },
      { src: '/assets/codzy-quest-ide.webp', caption: { en: 'Story Quest IDE: Step-by-Step Runner, Hints (0/3) & Animated Scene', fr: 'IDE de Quête Interactive : Exécution Pas-à-Pas, Indices (0/3) & Scène Animée' } },
    ],
    featured: true,
  },
  {
    id: 'codtech-store',
    title: 'CODTECH Store',
    subtitle: {
      en: 'End to End Digital License E Commerce, D17 Checkout & Growth Engine',
      fr: 'E Commerce Multi Fournisseurs, Paiement D17 & Acquisition Organique',
    },
    category: ['fullstack', 'devops'],
    year: '2025–2026',
    context: { en: 'CODZY Product · Live E Commerce & Growth', fr: 'Produit CODZY · E Commerce Live & Growth' },
    summary: {
      en: 'Production Tunisian digital license storefront combining a real time 3 API wholesale comparator, encrypted transport, D17 Mobile & voucher checkout, interactive WhatsApp/Telegram fulfillment, and VPS hardening.',
      fr: 'Boutique tunisienne en production combinant un comparateur temps réel de 3 API fournisseurs, transport chiffré, paiement D17 Mobile & bons d’achat, validation WhatsApp/Telegram interactive et durcissement VPS.',
    },
    highlights: {
      en: [
        'Real time multi supplier aggregator (aggregator.js) comparing 3 upstream wholesale APIs with manual stock fallback, automated fulfillment state machine, store credits, claims service, and verified reviews.',
        'Native Tunisian checkout supporting D17 Mobile, Voucher / Store Credit balance lookup (/confirm-payment), promo codes, operating-hours gating, and interactive WhatsApp + Telegram admin approval buttons.',
        'Security, reliability & ops: encrypted client server data transport (secure_cipher.js), rate limiting, SSR SEO, PostgreSQL (pg), Nodemailer delivery, and automated VPS deploy/hardening/backup scripts.',
      ],
      fr: [
        'Agrégateur multi fournisseurs temps réel (aggregator.js) comparant 3 API de gros avec fallback stock manuel, machine à états d’exécution, avoirs, réclamations et avis vérifiés.',
        'Parcours tunisien complet : paiement D17 Mobile, suivi de commande & solde bon d’achat (/confirm-payment), codes promo, horaires d’ouverture et boutons d’approbation WhatsApp + Telegram.',
        'Sécurité, fiabilité & ops : transport chiffré client serveur (secure_cipher.js), rate limiting, SSR SEO, PostgreSQL (pg), Nodemailer et scripts VPS (déploiement, hardening, backup).',
      ],
    },
    stack: ['Node.js', 'PostgreSQL', 'D17 Mobile', 'WhatsApp & Telegram', 'Nodemailer', 'AES Transport', 'SSR SEO', 'VPS Hardening'],
    metricLabel: { en: 'Live Store', fr: 'Boutique Live' },
    metricValue: 'codtech.tn · Live',
    artwork: 'codtech-store',
    previewImage: '/assets/codtech-store-hero.webp',
    galleryImages: [
      { src: '/assets/codtech-store-hero.webp', caption: { en: 'Hero, 3D Product Carousel, Verified Reviews & 24h Guarantee', fr: 'Accueil, Carrousel 3D, Avis Vérifiés & Garantie 24h' } },
      { src: '/assets/codtech-store-catalog.webp', caption: { en: 'Catalog Filters & Tunisian Payments Strip (D17, Vouchers, Flouci)', fr: 'Catalogue Filtrable & Moyens de Paiement (D17, Bons, Flouci)' } },
      { src: '/assets/codtech-store-modal.webp', caption: { en: 'Product Details Modal, Delivery Format & Quantity Selector', fr: 'Fiche Produit, Mode de Livraison & Sélecteur de Quantité' } },
      { src: '/assets/codtech-store-checkout.webp', caption: { en: 'D17 Mobile, Store Credit Voucher & Promo Checkout Flow', fr: 'Paiement D17 Mobile, Bon d’Achat & Code Promo' } },
      { src: '/assets/codtech-store-tracking.webp', caption: { en: 'Order Tracking & Voucher Balance Lookup (/confirm-payment)', fr: 'Suivi de Commande & Solde Bon d’Achat (/confirm-payment)' } },
    ],
    liveNote: {
      en: 'Live production storefront at codtech.tn.',
      fr: 'Boutique en production sur codtech.tn.',
    },
  },
  {
    id: 'ai-quant-scanner',
    title: 'Trading Indicator',
    subtitle: {
      en: 'AI Powered Crypto Market & Strategy Dashboard',
      fr: 'Tableau de Bord Crypto & Stratégies IA',
    },
    category: ['ai-data', 'fullstack'],
    year: '2026',
    context: { en: 'Independent Project · Full Stack & AI', fr: 'Projet Indépendant · Full Stack & IA' },
    summary: {
      en: 'Full stack institutional crypto futures terminal scanning 100 to 150 perpetual pairs (520+ universe), pairing a 3 tier Node.js, Netlify & Cloudflare gateway with Supabase PostgreSQL, a 7 agent Google Gemini AI consensus committee, an interactive Strategy Knowledge Graph, TradingView multi chart grids, historical backtesting, and live SEC 8-K / NLP sentiment feeds.',
      fr: 'Terminal crypto futures 3 tiers scannant 100 à 150 paires perpétuelles (univers 520+) : passerelle Node.js, Netlify & Cloudflare, Supabase PostgreSQL, comité multi agents Google Gemini (7 agents), graphe de connaissances interactif, grille multi graphes TradingView, backtesting historique et flux SEC 8-K / NLP.',
    },
    highlights: {
      en: [
        'TradingAgents AI War Room (Google Gemini API, Gemini 3.5 Flash Lite): 7 agent consensus pipeline ported from TauricResearch/TradingAgents with 4 parallel analysts, 2 round dialectic Bull vs Bear debate, adversarial Risk Council audit, and binding Portfolio Manager directive across 7 live data feeds (K Lines, Funding, L2 Depth, SEC 8-K, Polymarket, FRED macro, Fear & Greed).',
        '3 tier architecture (24 nodes · 26 relations) uniting a 9 page SPA (TradingView 6 timeframe multi chart grid: 15m/30m/1h/4h/1d/1w), Node.js / Netlify Functions / Cloudflare Pages edge proxies with TTL caching, and Supabase PostgreSQL 15 (eu-west-1).',
        'Interactive Strategy Knowledge Graph (32 nodes, 5 layers) connecting Binance Futures K lines, indicators (EMA, RSI, MACD, Bollinger, ATR, ADX, DMI), Regime FSM states, alpha engines, and an RL risk governor with maker post only routing.',
        'Historical Backtest Engine (0.04% taker fee + 0.02% slippage, equity curve, drawdown, Sharpe, profit factor, logic attribution), L2 order book slippage modeling, and live Signal Verifier / Accuracy Oracle.',
      ],
      fr: [
        'TradingAgents AI War Room (Google Gemini API, Gemini 3.5 Flash Lite) : pipeline multi agents (7 agents) inspiré de TauricResearch/TradingAgents avec 4 analystes parallèles, débat dialectique Bull vs Bear en 2 rounds, comité de risque contradictoire et directive finale Portfolio Manager sur 7 flux live (K Lines, Funding, L2, SEC 8-K, Polymarket, macro FRED, Fear & Greed).',
        'Architecture 3 tiers (24 nœuds · 26 relations) combinant une SPA à 9 modules (grille TradingView 6 unités : 15m/30m/1h/4h/1d/1w), des proxies Node.js / Netlify Functions / Cloudflare Pages avec cache TTL et Supabase PostgreSQL 15 (eu-west-1).',
        'Graphe de connaissances interactif (32 nœuds, 5 couches) reliant les flux Binance Futures, indicateurs (EMA, RSI, MACD, Bollinger, ATR, ADX, DMI), automate de régimes (FSM), moteurs alpha et gouverneur de risque RL.',
        'Backtesting historique (frais taker 0,04 % + slippage 0,02 %, équité, drawdown, Sharpe, profit factor, attribution), slippage L2 et vérificateur de signaux / oracle de calibration.',
      ],
    },
    stack: ['JavaScript', 'Google Gemini API', 'Multi Agent AI', 'Node.js', 'Netlify Functions', 'Cloudflare Pages', 'Supabase', 'PostgreSQL', 'TradingView', 'NLP Sentiment'],
    metricLabel: { en: 'Live Scanner', fr: 'Scanner Live' },
    metricValue: '100 to 150 Pairs · 7 Agents',
    artwork: 'quant',
    previewImage: '/assets/quant-signal.webp',
    galleryImages: [
      { src: '/assets/quant-signal.webp', caption: { en: 'Live WebSocket Signal Card, Indicators & R:R Sizing', fr: 'Carte Signal WebSocket Live & Dimensionnement R:R' } },
      { src: '/assets/quant-agents.webp', caption: { en: 'TradingAgents AI War Room: 7-Agent Gemini Consensus Committee', fr: 'TradingAgents AI War Room : Comité 7 Agents Gemini' } },
      { src: '/assets/quant-graph.webp', interactive: 'strategy-graph', caption: { en: 'Causal Strategy Knowledge Graph (Data -> FSM -> Alpha -> Risk)', fr: 'Graphe de Connaissances Causal (Data -> FSM -> Alpha -> Risque)' } },
      { src: '/assets/quant-multichart.webp', caption: { en: 'TradingView 6-Timeframe Multi-Chart Grid (15m / 30m / 1h / 4h / 1d / 1w)', fr: 'Grille Multi-Graphes TradingView (15m / 30m / 1h / 4h / 1d / 1w)' } },
      { src: '/assets/quant-arch.webp', caption: { en: '3-Tier System Architecture & Relationship Engine (24 Nodes)', fr: 'Architecture Système 3 Tiers & Moteur Relationnel (24 Nœuds)' } },
      { src: '/assets/quant-backtest.webp', caption: { en: 'Historical Backtest Replay, Equity Curve & Logic Attribution', fr: 'Backtesting Historique, Courbe d’Équité & Attribution' } },
      { src: '/assets/quant-scanner.webp', caption: { en: 'Market Scanner & Background Signal Verifier (150 Pairs)', fr: 'Scanner Marché & Vérificateur en Arrière-Plan (150 Paires)' } },
      { src: '/assets/quant-sentiment.webp', caption: { en: 'Live SEC EDGAR 8-K Filings & NLP Sentiment Engine', fr: 'Flux SEC EDGAR 8-K & Moteur de Sentiment NLP' } },
      { src: '/assets/quant-accuracy.webp', caption: { en: 'AI Prediction Calibration & Evaluation Oracle', fr: 'Calibration des Prédictions IA & Oracle d’Évaluation' } },
    ],
  },
  {
    id: 'ai-cv-module',
    title: 'Smart CV Parser',
    subtitle: {
      en: 'Automated PDF Resume Extractor (Gemini AI & Python)',
      fr: 'Extracteur Automatisé de CV PDF (Gemini IA & Python)',
    },
    category: ['ai-data'],
    year: '2024',
    context: { en: 'Summer Internship · Digital Power Consulting', fr: 'Stage d’été · Digital Power Consulting' },
    summary: {
      en: 'Built and compared two PDF CV extraction architectures for DPC: a generative AI pipeline (Streamlit + PyPDF2 + Gemini Pro returning structured JSON) and a deterministic Flask parser (pdfplumber + 18 modular regex & keyword extractors).',
      fr: 'Conception et comparaison de deux approches d’extraction de CV PDF chez DPC : un pipeline IA générative (Streamlit + PyPDF2 + Gemini Pro vers JSON structuré) et un parseur Flask déterministe (pdfplumber + 18 extracteurs regex et dictionnaires).',
    },
    highlights: {
      en: [
        'Track 1 (LLM / Generative AI): PyPDF2 multi page extraction feeding Google Gemini Pro (google.generativeai) to return structured JSON fields (dates, client, team composition, role, tech environment) in a Streamlit UI.',
        'Track 2 (Deterministic Python): Flask 3.0.2 web app powered by pdfplumber and 18 modular extraction functions (resumeparser.py) using regex patterns and curated keyword dictionaries.',
        'Extracted emails, phone numbers, languages, programming & markup languages, databases, APIs, OS, design patterns, architectures, methodologies, and tools, laying the foundation for the Find Me PFE pipeline.',
      ],
      fr: [
        'Approche 1 (IA Générative / LLM) : extraction multi pages PyPDF2 + Google Gemini Pro (google.generativeai) retournant un JSON structuré (dates, client, équipe, rôle, environnement) dans Streamlit.',
        'Approche 2 (Python Déterministe) : application Flask 3.0.2 avec pdfplumber et 18 fonctions modulaires (resumeparser.py) basées sur des regex et listes de mots clés spécialisées.',
        'Détection d’emails, téléphones, langues, langages, bases de données, APIs, OS, design patterns, architectures, méthodologies et outils (base directe du pipeline PFE Find Me).',
      ],
    },
    stack: ['Python', 'Google Gemini API', 'Streamlit', 'Flask 3.0', 'PyPDF2', 'pdfplumber', 'Regex', 'JSON', 'Tesseract OCR'],
    metricLabel: { en: 'Architecture', fr: 'Architecture' },
    metricValue: '2 Engines · 18 Functions',
    artwork: 'cv-module',
    previewImage: '/assets/cv-parser-upload.webp',
    galleryImages: [
      { src: '/assets/cv-parser-upload.webp', caption: { en: 'PDF Resume Upload Interface (Streamlit + PyPDF2 / Gemini Pro)', fr: 'Interface d’Import de CV PDF (Streamlit + PyPDF2 / Gemini Pro)' } },
      { src: '/assets/cv-parser-json.webp', caption: { en: 'Structured JSON Extraction Output (Anonymized Demo Data)', fr: 'Extraction JSON Structurée (Données Démo Anonymisées)' } },
    ],
  },
  {
    id: 'cipem-lms',
    title: 'CIPEM E Learning Portal',
    subtitle: {
      en: 'Bilingual Course & Multimedia Management (MERN)',
      fr: 'Gestion de Cours & Médias Bilingue (MERN)',
    },
    category: ['fullstack'],
    year: '2023',
    context: { en: 'Internship · CIPEM Tunisia', fr: 'Stage · CIPEM Tunisie' },
    summary: {
      en: 'Extended a MERN stack training platform with responsive course, user, and multimedia (PDF, video) management modules tailored for bilingual French and English learners.',
      fr: 'Extension d’une plateforme de formation MERN avec gestion des cours, utilisateurs et médias (PDF, vidéo), adaptée aux utilisateurs francophones et anglophones.',
    },
    highlights: {
      en: [
        'Implemented course, user, and multimedia content workflows (PDF & video) with smooth performance.',
        'Adapted UI and content flows for bilingual English- and French speaking audiences.',
      ],
      fr: [
        'Développement de la gestion des cours, utilisateurs et contenus PDF/vidéo.',
        'Adaptation bilingue FR/EN de l’interface et des parcours.',
      ],
    },
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    artwork: 'cipem',
    previewImage: '/assets/cipem-portal.webp',
    galleryImages: [
      { src: '/assets/cipem-portal.webp', caption: { en: 'Course, Module & Chapter Management Portal (CIPEM)', fr: 'Portail de Gestion des Formations, Modules & Chapitres (CIPEM)' } },
    ],
  },
  {
    id: 'orange-dwh',
    title: 'Orange B2B BI & Forecasting',
    subtitle: {
      en: 'B2B Data Warehouse, Sales Team Performance Dashboards & Forecasting',
      fr: 'Entrepôt de Données B2B, Suivi de Rendement Commercial & Prédiction',
    },
    category: ['ai-data'],
    year: '2022',
    context: { en: "Bachelor's Thesis (PFE) · Orange Tunisia", fr: 'PFE Licence Big Data · Orange Tunisie' },
    summary: {
      en: 'Designed a B2B data warehouse, built business intelligence dashboards to track sales team performance, and developed sales forecasting models.',
      fr: 'Conception d’un entrepôt de données B2B, réalisation de tableaux de bord décisionnels pour suivre le rendement des équipes commerciales et modélisation prédictive des ventes.',
    },
    highlights: {
      en: [
        'Structured a B2B data warehouse centralizing commercial activity, sales pipelines, suspensions, and churn records.',
        'Built business intelligence dashboards to help managers monitor sales team performance across regions and services.',
        'Developed sales forecasting models to anticipate future revenue trends and support decision-making.',
      ],
      fr: [
        'Conception d’un entrepôt de données B2B centralisant l’activité commerciale, les ventes, les suspensions et les résiliations.',
        'Réalisation de tableaux de bord décisionnels permettant de suivre le rendement des équipes commerciales par région et service.',
        'Développement de modèles prédictifs des ventes pour anticiper l’évolution du chiffre d’affaires.',
      ],
    },
    stack: ['Business Intelligence', 'Data Warehouse', 'ETL', 'Dashboards', 'Sales Forecasting'],
    metricLabel: { en: 'Focus', fr: 'Objectif' },
    metricValue: 'Sales Performance · BI',
    artwork: 'orange',
    previewImage: '/assets/orange-powerbi-churn.webp',
    galleryImages: [
      { src: '/assets/orange-powerbi-churn.webp', caption: { en: 'Power BI Dashboard: B2B Churn / Résiliation Analysis (-476)', fr: 'Tableau de Bord Power BI : Analyse Résiliation B2B (-476)' } },
      { src: '/assets/orange-powerbi-suspension.webp', caption: { en: 'Power BI Dashboard: Suspension Analysis (FID Team Filter, -143)', fr: 'Tableau de Bord Power BI : Analyse Suspension (Filtre Équipe FID, -143)' } },
      { src: '/assets/orange-dw-constellation.webp', caption: { en: 'Constellation Data Warehouse Physical Model (6 Fact Tables, GIMSI)', fr: 'Modèle Physique du Data Warehouse en Constellation (6 Tables de Faits, GIMSI)' } },
      { src: '/assets/orange-talend-etl.webp', caption: { en: 'Talend Open Studio Multi-Source ETL Job (tMap, tUnite, tUniqRow)', fr: 'Pipeline ETL Multi-Sources Talend Open Studio (tMap, tUnite, tUniqRow)' } },
      { src: '/assets/orange-sql-fact-load.webp', caption: { en: 'SQL Server Fact Table Load Verification (fact_table_data, 1000 Rows)', fr: 'Vérification de Chargement SQL Server (fact_table_data, 1000 Lignes)' } },
      { src: '/assets/orange-forecast-curves.webp', caption: { en: 'Python Time-Series Forecasting: Moving Average (MA) vs Autoregressive (AR)', fr: 'Prédiction Temporelle Python : Moyenne Mobile (MA) vs Autorégressif (AR)' } },
      { src: '/assets/orange-forecast-metrics.webp', caption: { en: 'Model Evaluation Metrics: MA Selected (RMSE 7,554.90 vs 9,556.17 AR)', fr: 'Évaluation des Modèles : MA Retenu (RMSE 7 554,90 vs 9 556,17 AR)' } },
    ],
    liveNote: {
      en: '7 curated PII free slides extracted from the 44 page thesis deck; client- and employee level views omitted intentionally (NDA hygiene).',
      fr: '7 diapositives sélectionnées sans données personnelles issues du mémoire (44 pages) ; vues nominatives omises (NDA).',
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance',
    role: { en: 'Freelance Software Engineer & Builder', fr: 'Ingénieur Logiciel Freelance & Créateur' },
    company: 'Independent',
    location: { en: 'Tunisia', fr: 'Tunisie' },
    period: { en: 'Aug 2025 – Present', fr: 'août 2025 – présent' },
    type: { en: 'Freelance / Product', fr: 'Freelance / Produits' },
    bullets: {
      en: [
        'Kalemni (QR Alert Platform): Built a web app letting anyone report a lost item, pet, or parked car by scanning a QR code, sending an instant WhatsApp alert with a live photo and GPS location without exposing the owner’s phone number (5 products, FR/EN/AR, spam protection).',
        'CodLearn (Interactive Learning): Built a gamified coding platform with a visual system design simulator (40 lessons, 9 modules) and built in code runner (Python, Algorithms, SQL, PHP, HTML/CSS/JS) directly in the browser.',
        'CODTECH Store (codtech.tn): Launched an online store selling software licenses that automatically compares 3 suppliers, with local checkout (D17/Flouci) and WhatsApp order tracking.',
        'Trading Indicator (Crypto Analysis): Built a real time market analysis tool tracking 100 to 150 cryptocurrencies, combining AI assisted trade reviews, risk simulation, and live economic news.',
      ],
      fr: [
        'Kalemni (Alertes QR) : Création d’une application permettant de signaler un objet perdu, un animal ou un véhicule par simple scan QR, avec alerte WhatsApp (photo en direct et position GPS) sans exposer le numéro du propriétaire (5 produits, FR/EN/AR, antispam).',
        'CodLearn (Apprentissage du code) : Création d’une plateforme éducative ludique avec simulateur visuel d’architecture (40 leçons, 9 modules) et exécution de code (Python, Algorithmique, SQL, PHP, HTML/CSS/JS) directement dans le navigateur.',
        'CODTECH Store (codtech.tn) : Lancement d’une boutique en ligne de licences logicielles comparant automatiquement 3 fournisseurs, avec paiement local (D17/Flouci) et suivi WhatsApp.',
        'Trading Indicator (Analyse crypto) : Développement d’une plateforme d’aide à la décision suivant 100 à 150 cryptomonnaies en temps réel, avec analyse IA, simulation de scénarios de risque et actualités économiques.',
      ],
    },
    stack: ['Angular 18', 'Spring Boot 3', 'Node.js', 'PostgreSQL', 'Supabase', 'Nginx', 'Gemini API'],
  },
  {
    id: 'dpc-pfe',
    role: { en: 'Full Stack, AI & DevOps Engineering Intern (PFE “Find Me”)', fr: 'Stagiaire Ingénieur Full Stack, IA & DevOps (PFE « Find Me »)' },
    company: 'Digital Power Consulting',
    location: { en: 'Tunis, Tunisia', fr: 'Tunis, Tunisie' },
    period: { en: 'Jan 2025 – Jul 2025', fr: 'janv. 2025 – juil. 2025' },
    type: { en: 'Signed PFE', fr: 'PFE Signé' },
    bullets: {
      en: [
        'Engineered Find Me, an ESN recruitment platform using Angular, Spring Boot, FastAPI, and PostgreSQL.',
        'Built OCR + Gemini CV parsing, multilingual semantic embeddings with cosine similarity matching, and KBIS/RNE validation.',
        'Automated CI/CD & GitOps deployment with Jenkins, SonarQube, Nexus, Docker, Kubernetes (Ingress), ArgoCD, and Prometheus.',
      ],
      fr: [
        'Conception de Find Me, plateforme de recrutement ESN (Angular, Spring Boot, FastAPI, PostgreSQL).',
        'Parsing OCR/Gemini, matching par embeddings multilingues (cosinus) et validation KBIS/RNE.',
        'CI/CD & GitOps : Jenkins, SonarQube, Nexus, Docker, Kubernetes (Ingress), ArgoCD et Prometheus.',
      ],
    },
    stack: ['Angular', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'ArgoCD', 'Kubernetes', 'Jenkins', 'Docker'],
  },
  {
    id: 'dpc-2024',
    role: { en: 'AI & Data Processing Intern', fr: 'Stagiaire Ingénierie IA & Traitement de Données' },
    company: 'Digital Power Consulting',
    location: { en: 'Tunis, Tunisia', fr: 'Tunis, Tunisie' },
    period: { en: 'Mid-Jun 2024 – Aug 2024 (2.5 mo)', fr: 'mi-juin 2024 – août 2024 (2,5 mois)' },
    type: { en: 'Internship', fr: 'Stage' },
    bullets: {
      en: [
        'Built two CV parsing pipelines: an LLM extractor (Streamlit, PyPDF2, Google Gemini Pro → structured JSON) and a deterministic parser (Flask 3.0, pdfplumber, 18 regex/dictionary functions).',
      ],
      fr: [
        'Développement de deux parseurs de CV PDF : pipeline LLM (Streamlit, PyPDF2, Google Gemini Pro → JSON) et parseur déterministe (Flask 3.0, pdfplumber, 18 fonctions regex/dictionnaires).',
      ],
    },
    stack: ['Python', 'Gemini API', 'Streamlit', 'Flask 3.0', 'PyPDF2', 'pdfplumber'],
  },
  {
    id: 'cipem',
    role: { en: 'Full Stack Web Development Intern', fr: 'Stagiaire Développement Web Full Stack' },
    company: 'CIPEM',
    location: { en: 'Tunisia', fr: 'Tunisie' },
    period: { en: 'Jun 2023 – Aug 2023', fr: 'juin 2023 – août 2023' },
    type: { en: 'Internship', fr: 'Stage' },
    bullets: {
      en: ['Developed bilingual (EN/FR) course, user, and multimedia management (PDF, video) on a MERN stack platform.'],
      fr: ['Gestion bilingue (FR/EN) des cours, utilisateurs et médias (PDF, vidéo) sur une stack MERN.'],
    },
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  },
  {
    id: 'orange',
    role: { en: "Data Analyst Intern (Bachelor's PFE)", fr: 'Stagiaire Analyse de Données (PFE Licence)' },
    company: 'Orange Tunisia',
    location: { en: 'Tunisia', fr: 'Tunisie' },
    period: { en: 'Feb 2022 – May 2022', fr: 'fév. 2022 – mai 2022' },
    type: { en: 'PFE · BI', fr: 'PFE · BI' },
    bullets: {
      en: ['Designed a B2B data warehouse, built business intelligence dashboards to track sales team performance, and developed sales forecasting models.'],
      fr: ['Conception d’un entrepôt de données B2B, réalisation de tableaux de bord décisionnels pour suivre le rendement des équipes commerciales et modélisation prédictive des ventes.'],
    },
    stack: ['BI', 'Data Warehouse', 'ETL', 'Forecasting'],
  },
];

export const EDUCATION = [
  {
    degree: { en: 'Engineering Degree in Computer Science', fr: "Cycle d'ingénieur en informatique" },
    school: 'Institut Supérieur des Arts Multimédia (ISAMM), Manouba',
    period: '2022 – 2025',
  },
  {
    degree: { en: "Bachelor's Degree in Big Data and Data Analysis", fr: 'Licence en Big Data et Analyse des données' },
    school: 'Institut Supérieur des Arts Multimédia (ISAMM), Manouba',
    period: '2019 – 2022',
  },
];

export const DATACAMP_POWERBI_COURSES: DataCampCourse[] = [
  { id: '#48,898,932', title: 'Introduction to Power BI', hours: 4, date: 'Jul 20, 2026' },
  { id: '#48,901,131', title: 'Introduction to DAX in Power BI', hours: 3, date: 'Jul 21, 2026' },
  { id: '#48,945,937', title: 'Data Visualization in Power BI', hours: 3, date: 'Sep 22, 2026' },
  { id: '#50,028,202', title: 'Case Study: Analyzing Customer Churn in Power BI', hours: 3, date: 'Sep 24, 2026' },
  { id: '#50,067,681', title: 'Data Preparation in Power BI', hours: 3, date: 'Sep 25, 2026' },
  { id: '#50,085,066', title: 'Data Transformation in Power BI', hours: 3, date: 'Sep 28, 2026' },
  { id: '#50,127,762', title: 'Data Modeling in Power BI', hours: 3, date: 'Sep 29, 2026' },
  { id: '#50,151,350', title: 'Intermediate Data Modeling in Power BI', hours: 3, date: 'Oct 01, 2026' },
  { id: '#50,191,240', title: 'Case Study: HR Analytics in Power BI', hours: 3, date: 'Oct 01, 2026' },
  { id: '#50,193,941', title: 'DAX Functions in Power BI', hours: 3, date: 'Oct 02, 2026' },
  { id: '#50,211,625', title: 'Intermediate DAX in Power BI', hours: 3, date: 'Oct 05, 2026' },
  { id: '#50,258,129', title: 'Exploratory Data Analysis in Power BI', hours: 3, date: 'Oct 18, 2026' },
];

export const ASSOCIATIONS = [
  {
    name: 'LIONS Club',
    role: { en: 'Member', fr: 'Membre' },
    period: '2024 – 2025',
    icon: 'fa-solid fa-handshake-angle',
  },
  {
    name: 'Jeunes Ingénieurs ISAMM',
    role: { en: 'Event Team Member', fr: "Membre de l'équipe événementielle" },
    period: '2023 – 2024',
    icon: 'fa-solid fa-calendar-check',
  },
];
