import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDxKu5kVI7wRRNKxo8tK9FtTqx0SCcppXk",
  authDomain: "gnadvisors-c664d.firebaseapp.com",
  projectId: "gnadvisors-c664d",
  storageBucket: "gnadvisors-c664d.firebasestorage.app",
  messagingSenderId: "195225732151",
  appId: "1:195225732151:web:c3b31a6b6971b7d5a26bb2",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const data = {
  "nav/en": { about: "About", who: "Who We Are", services: "Services", contact: "Contact", footer: "All rights reserved." },
  "nav/fr": { about: "À propos", who: "Qui sommes-nous", services: "Services", contact: "Contact", footer: "Tous droits réservés." },

  "assets/about":      { heroUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80" },
  "assets/who-we-are": { heroUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&q=80" },
  "assets/services":   { heroUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80" },
  "assets/contact":    { heroUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1400&q=80" },

  "about/en": {
    heroTitle: "About", heroAccent: "GN Advisors", heroSub: "Advisory & consulting in financial services",
    subtitle: "Our Company", title: "About GN Advisors",
    p1: "GN Advisors Ltd has been founded by Guillaume Nicolle in 2025.",
    p2: "It is a UK incorporated company, whose business office is located in London.",
    p3: "It currently has 2 employees and provides advisory and consulting in financial services for UK and other international clients.",
  },
  "about/fr": {
    heroTitle: "À propos de", heroAccent: "GN Advisors", heroSub: "Conseil et consulting en services financiers",
    subtitle: "Notre Société", title: "À propos de GN Advisors",
    p1: "GN Advisors Ltd a été fondée par Guillaume Nicolle en 2025.",
    p2: "C'est une société enregistrée au Royaume-Uni, dont le siège social est situé à Londres.",
    p3: "Elle compte actuellement 2 employés et fournit des services de conseil et de consulting en services financiers pour des clients britanniques et internationaux.",
  },

  "who-we-are/en": {
    heroTitle: "Who We", heroAccent: "Are", heroSub: "Decades of expertise across global financial markets",
    subtitle: "Our Founder", title: "Guillaume Nicolle",
    p1: "Guillaume Nicolle has spent twenty years in trading and management positions in International Banks (JP Morgan, Merrill Lynch and Banco Santander) on financial markets activities, and then 15 years in multi-billion International Hedge Funds (such as Alphadyne Asset Management and Graham Capital) as Partner, Portfolio Manager or CEO.",
    p2: "In 2025, he launched GN-Advisors, an Advisory company designed to provide services in the financial industry, assist Banks or Asset Management leaders, and take care of leading specific financial projects in a base of international clients in London, New York, Emerging Markets countries and Paris.",
    p3: "His experience in Banks as Managing Director, in the fields of global markets, fixed income, credit markets, FX and Emerging Markets, has provided him with commensurate experience in running finance businesses, and is now engaged with banks for advisory services.",
    p4: "Besides, his long-time Hedge Fund experience has allowed him to become expert on investment strategies, portfolio construction, risk management and hedge fund governance; he is also well connected with Asset Manager professionals as well as with its Investors base. His services also include consulting or advisory roles with investment firms.",
    p5: "Additionally, he is also currently involved as Advisor for a Balance Sheet optimisation services company, more specifically on helping them with business development, using his Emerging Markets knowledge as well as his long-term structured finance experience.",
    p6: "Last, he is intervening on the education side as lecturer, to pass on his knowledge to younger generations.",
  },
  "who-we-are/fr": {
    heroTitle: "Qui", heroAccent: "sommes-nous", heroSub: "Des décennies d'expertise sur les marchés financiers mondiaux",
    subtitle: "Notre Fondateur", title: "Guillaume Nicolle",
    p1: "Guillaume Nicolle a passé vingt ans à des postes de trading et de direction dans des banques internationales (JP Morgan, Merrill Lynch et Banco Santander) sur les activités de marchés financiers, puis 15 ans dans des Hedge Funds internationaux multi-milliards (tels qu'Alphadyne Asset Management et Graham Capital) en tant qu'Associé, Gérant de Portefeuille ou Directeur Général.",
    p2: "En 2025, il a lancé GN-Advisors, une société de conseil conçue pour fournir des services dans le secteur financier, accompagner les dirigeants de banques ou de sociétés de gestion d'actifs, et prendre en charge des projets financiers spécifiques auprès d'une base de clients internationaux à Londres, New York, dans les pays émergents et à Paris.",
    p3: "Son expérience en tant que Directeur Général dans les banques, dans les domaines des marchés mondiaux, du revenu fixe, des marchés de crédit, du change et des marchés émergents, lui a apporté une expérience considérable dans la gestion d'activités financières, et il est désormais engagé auprès de banques pour des services de conseil.",
    p4: "Par ailleurs, sa longue expérience dans les Hedge Funds lui a permis de devenir expert en stratégies d'investissement, construction de portefeuille, gestion des risques et gouvernance de fonds alternatifs ; il est également bien connecté avec les professionnels de la gestion d'actifs ainsi qu'avec leur base d'investisseurs. Ses services comprennent également des rôles de conseil auprès de sociétés d'investissement.",
    p5: "De plus, il est actuellement impliqué en tant que Conseiller pour une société de services d'optimisation de bilan, plus spécifiquement pour les accompagner dans leur développement commercial, en utilisant sa connaissance des marchés émergents ainsi que son expérience de longue date en finance structurée.",
    p6: "Enfin, il intervient dans le domaine de l'éducation en tant que chargé de cours, afin de transmettre son savoir aux jeunes générations.",
  },

  "services/en": {
    heroTitle: "Our", heroAccent: "Services", heroSub: "Tailored advisory for banks, funds and financial institutions",
    subtitle: "What We Offer", title: "Services", intro: "Our services include:",
    s1: "Financial consulting and advisory on international markets, providing financial markets analysis, assessment and recommendations",
    s2: "Strategic advisory for financial services companies, including banks, hedge funds, asset managers, structured finance companies",
    s3: "Onsite consulting for financial services companies",
    s4: "Advisory board for investment funds",
    s5: "Business development advisory for structured finance companies",
    s6: "Financial topics lecturer, intervening occasionally in UK Business schools and Universities",
    clientsSubtitle: "Geographic Reach", clientsTitle: "Our Clients",
    clientsText: "Our current clients and active discussions include clients in: the United Kingdom, France, the United States and Mexico.",
  },
  "services/fr": {
    heroTitle: "Nos", heroAccent: "Services", heroSub: "Conseil sur mesure pour les banques, fonds et institutions financières",
    subtitle: "Ce que nous proposons", title: "Services", intro: "Nos services comprennent :",
    s1: "Conseil et consulting financier sur les marchés internationaux, fournissant analyses, évaluations et recommandations sur les marchés financiers",
    s2: "Conseil stratégique pour les sociétés de services financiers, y compris les banques, hedge funds, gestionnaires d'actifs et sociétés de finance structurée",
    s3: "Conseil sur site pour les sociétés de services financiers",
    s4: "Conseil d'administration consultatif pour les fonds d'investissement",
    s5: "Conseil en développement commercial pour les sociétés de finance structurée",
    s6: "Chargé de cours en finance, intervenant occasionnellement dans des écoles de commerce et universités britanniques",
    clientsSubtitle: "Portée Géographique", clientsTitle: "Nos Clients",
    clientsText: "Nos clients actuels et discussions en cours incluent des clients au Royaume-Uni, en France, aux États-Unis et au Mexique.",
  },

  "contact/en": {
    heroTitle: "Contact", heroAccent: "Us", heroSub: "Get in touch to discuss how we can help",
    subtitle: "Reach Out", title: "Contact Us",
    text: "Please feel free to reach out to discuss your advisory needs.",
    emailLabel: "Email", phoneLabel: "Phone", locationLabel: "Location", city: "London, United Kingdom",
  },
  "contact/fr": {
    heroTitle: "Contactez-", heroAccent: "nous", heroSub: "Prenez contact pour discuter de comment nous pouvons vous aider",
    subtitle: "Nous joindre", title: "Contactez-nous",
    text: "N'hésitez pas à nous contacter pour discuter de vos besoins en conseil.",
    emailLabel: "E-mail", phoneLabel: "Téléphone", locationLabel: "Localisation", city: "Londres, Royaume-Uni",
  },
};

async function seed() {
  for (const [path, fields] of Object.entries(data)) {
    const [collection, docId] = path.split("/");
    await setDoc(doc(db, collection, docId), fields);
    console.log("Wrote", path);
  }
  console.log("Done seeding Firestore!");
  process.exit(0);
}

seed();
