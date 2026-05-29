 import React, { useEffect, useState } from "react";

const DEADLINE = new Date("2025-10-15T23:59:59");
const WHATSAPP = "34604212520";

const PACKS = [
  { id: "diagnostic", title: "Pack Diagnostic", price: 85, desc: "Évaluation du potentiel rural" },
  { id: "installation", title: "Pack Installation", price: 120, desc: "Accompagnement avant départ" },
  { id: "elite", title: "Pack Élite", price: 450, desc: "Visa, transport et contrat garantis" },
  { id: "total", title: "Pack Total", price: 235, desc: "Suivi complet jusqu'à l'installation" },
];

const JOB_GROUPS = [
  {
    title: "Agriculture",
    jobs: ["Ouvrier agricole permanent", "Conducteur d'engins agricoles", "Ouvrier en élevage"],
  },
  {
    title: "Services sociaux",
    jobs: ["Auxiliaire de vie sociale", "Aide à domicile", "Aide-soignant"],
  },
];

const VILLAGES = [ 
  {
    id: 1,
    emoji: "🏞️",
    name: "Alquézar",
    region: "Aragon",
    price: 125,
    img: "https://images.unsplash.com/photo-1519750157634-bf8c0f1ebf6a?fit=crop&w=900&q=80",
    jobs: "Gérant d'hôtel, Serveur, Cuisinier",
    opportunity: "Reprise de l'hôtel-restaurant local",
    highlight: "🌤️ Charme historique et marché local actif",
    perks: [
      "Logement abordable dans un cadre naturel",
      "Coût de vie plus bas qu'en ville",
      "Écoles et services locaux accessibles",
    ],
  },
  {
    id: 2,
    emoji: "🌿",
    name: "Tejeda",
    region: "Grande Canarie",
    price: 85,
    img: "https://images.unsplash.com/photo-1505245208761-ba872912fac0?fit=crop&w=900&q=80",
    jobs: "Guide touristique, Maraîcher, Chauffeur",
    opportunity: "Développement du tourisme éco-responsable",
    highlight: "☀️ Climat doux toute l'année",
    perks: [
      "Vie ensoleillée près de la nature",
      "Moins de stress et plus de liberté",
      "Écoles internationales accessibles",
    ],
  },
  {
    id: 3,
    emoji: "🏰",
    name: "Aínsa",
    region: "Aragon",
    price: 145,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?fit=crop&w=900&q=80",
    jobs: "Boulanger, Pâtissier",
    opportunity: "Création d'une boulangerie-pâtisserie artisanale",
    highlight: "🏘️ Village médiéval, tourisme culturel",
    perks: [
      "Logement de caractère à prix serré",
      "Vie de village conviviale",
      "Education locale avec ambiance familiale",
    ],
  },
  {
    id: 4,
    emoji: "🌄",
    name: "Ronda",
    region: "Andalousie",
    price: 160,
    img: "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?fit=crop&w=900&q=80",
    jobs: "Infirmier, Aide-soignant, Pharmacien",
    opportunity: "Besoin urgent de personnel de santé rurale",
    highlight: "🌿 Paysages spectaculaires et culture andalouse",
    perks: [
      "Accès à des services médicaux et culturels",
      "Coût de la vie inférieur aux grandes villes",
      "Écoles publiques et privées disponibles",
    ],
  },
  {
    id: 5,
    emoji: "🏡",
    name: "Frigiliana",
    region: "Andalousie",
    price: 95,
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?fit=crop&w=900&q=80",
    jobs: "Électricien, Plombier, Maçon",
    opportunity: "Maintenance et rénovation des bâtiments",
    highlight: "🌺 Village blanc en bord de mer",
    perks: [
      "Qualité de vie méditerranéenne",
      "Logement de rêve à prix maîtrisé",
      "Écoles à proximité des familles",
    ],
  },
  {
    id: 6,
    emoji: "🌊",
    name: "Cudillero",
    region: "Asturies",
    price: 110,
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?fit=crop&w=900&q=80",
    jobs: "Chauffeur SPL, Mécanicien naval",
    opportunity: "Relance de la coopérative de pêche et logistique",
    highlight: "🐟 Pêche traditionnelle et vue sur l'océan",
    perks: [
      "Vie active au bord de la mer",
      "Coût de la vie abordable",
      "Cercle familial et scolaire chaleureux",
    ],
  },
  {
    id: 7,
    emoji: "🌾",
    name: "Morella",
    region: "Valence",
    price: 75,
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?fit=crop&w=900&q=80",
    jobs: "Éducateur, Enseignant, Animateur",
    opportunity: "Soutien aux écoles locales et garde d'enfants",
    highlight: "🌲 Région naturelle et histoire médiévale",
    perks: [
      "Cadre calme propice à l'éducation des enfants",
      "Coût de vie très doux",
      "Proximité d'écoles rurales de qualité",
    ],
  },
  {
    id: 8,
    emoji: "🎨",
    name: "Cadaqués",
    region: "Catalogne",
    price: 150,
    img: "https://images.unsplash.com/photo-1500534314207-5c4b7b325b84?fit=crop&w=900&q=80",
    jobs: "Développeur web, Community Manager",
    opportunity: "Digitalisation des commerces du village",
    highlight: "🎭 Architecture artistique et mer Méditerranée",
    perks: [
      "Vie créative inspirée par la mer",
      "Un mode de vie plus stable et serein",
      "Écoles bilingues et programmes internationaux",
    ],
  },
  {
    id: 9,
    emoji: "🌱",
    name: "Albarracín",
    region: "Aragon",
    price: 65,
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=900&q=80",
    jobs: "Ouvrier agricole, Fromager",
    opportunity: "Reprise d'une exploitation agricole et élevage",
    highlight: "🍃 Ruralité authentique et air pur",
    perks: [
      "Logement simple et économique",
      "Accès direct aux produits frais locaux",
      "Écoles rurales au cœur de la communauté",
    ],
  },
  {
    id: 10,
    emoji: "⛰️",
    name: "Setenil de las Bodegas",
    region: "Andalousie",
    price: 135,
    img: "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?fit=crop&w=900&q=80",
    jobs: "Hôte d'accueil, Agent d'entretien",
    opportunity: "Gestion des gîtes ruraux et accueil",
    highlight: "🏘️ Maisons troglodytes et tourisme unique",
    perks: [
      "Vie quotidienne ancrée dans l'histoire",
      "Budget maîtrisé avec confort local",
      "Écoles et crèches de quartier disponibles",
    ],
  },
];

const TESTIMONIALS = [
  {
    name: "Aissatou Diop",
    origin: "Dakar, Sénégal → Frigiliana, Andalousie",
    text: "J'ai quitté Dakar avec l'espoir d'une vie plus sereine. Aujourd'hui, mes enfants ont une école de quartier et nous vivons au rythme du soleil.",
    stars: 5,
    initials: "AD",
    color: "#C8724A",
    photo: null,
  },
  {
    name: "Issa Traoré",
    origin: "Bamako, Mali → Ronda, Andalousie",
    text: "Le soutien humain et l'accompagnement m'ont permis de trouver un emploi stable. Je me sens fier de bâtir un avenir durable en Espagne.",
    stars: 5,
    initials: "IT",
    color: "#5A7A4A",
    photo: null,
  },
  {
    name: "Fatoumata Coulibaly",
    origin: "Abidjan, Côte d'Ivoire → Cadaqués, Catalogne",
    text: "La transition a changé ma famille. Ici, nous avons du temps, de l'air pur et des perspectives nouvelles grâce à un village qui nous a adoptés.",
    stars: 5,
    initials: "FC",
    color: "#C8A84B",
    photo: null,
  },
  {
    name: "Moussa Keita",
    origin: "Conakry, Guinée → Alquézar, Aragon",
    text: "J'avais peur de partir, mais j'ai trouvé une vraie communauté. Le rythme rural me donne de l'énergie pour entreprendre et aider les autres.",
    stars: 5,
    initials: "MK",
    color: "#91724E",
    photo: null,
  },
  {
    name: "Esi Mensah",
    origin: "Lomé, Togo → Aínsa, Aragon",
    text: "Mon rêve d'ouvrir une boulangerie est devenu réalité. L'espace, la qualité de vie et le soutien local ont été décisifs.",
    stars: 5,
    initials: "EM",
    color: "#A8763A",
    photo: null,
  },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');
:root {
  color-scheme: light;
  font-family: 'DM Sans', sans-serif;
  --terra: #C8724A;
  --ocre: #C8A84B;
  --olive: #5A7A4A;
  --cream: #FAF7F0;
  --parch: #F0EAD8;
  --ink: #1C1208;
  --soft: rgba(28, 18, 8, 0.05);
  --card: #fff7ee;
  --shadow: 0 24px 60px rgba(28, 18, 8, 0.12);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; min-height: 100vh; background: radial-gradient(circle at top left, rgba(200, 168, 75, 0.18), transparent 28%), radial-gradient(circle at right, rgba(90, 122, 74, 0.12), transparent 22%), linear-gradient(180deg, #FEF8EE 0%, #F7EEE4 100%); color: var(--ink); }
img { max-width: 100%; display: block; }
button, input, select, textarea { font: inherit; }
button { cursor: pointer; }
.main-container { width: min(1180px, 100%); margin: 0 auto; padding: 0 24px; }
nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 18px 24px; transition: all 0.35s ease; }
nav.scrolled { background: rgba(250, 247, 240, 0.92); backdrop-filter: blur(16px); box-shadow: 0 18px 45px rgba(28, 18, 8, 0.12); border-bottom: 1px solid rgba(28, 18, 8, 0.08); }
nav .nav-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.logo { display: flex; align-items: center; gap: 12px; font-weight: 700; letter-spacing: 0.03em; }
.logo span { color: var(--terra); font-family: 'Cormorant Garamond', serif; font-size: 1.25rem; }
.nav-links { display: flex; align-items: center; gap: 28px; }
.nav-links a { color: var(--ink); text-decoration: none; font-size: 0.95rem; font-weight: 500; }
.nav-links a:hover { color: var(--terra); }
.cta-button { border: 1px solid var(--terra); background: var(--terra); color: #fff; padding: 12px 20px; border-radius: 999px; font-weight: 600; transition: transform 0.25s ease, background 0.25s ease; }
.cta-button:hover { transform: translateY(-1px); background: #b65a37; }
.hamburger { display: none; width: 46px; height: 46px; border: 1px solid rgba(28,18,8,0.12); border-radius: 14px; align-items: center; justify-content: center; }
.hamburger span, .hamburger span::before, .hamburger span::after { content: ''; display: block; width: 20px; height: 2px; background: var(--ink); border-radius: 999px; transition: transform 0.25s ease; }
.hamburger span::before { transform: translateY(-6px); }
.hamburger span::after { transform: translateY(6px); }
.mobile-menu { display: none; position: fixed; top: 84px; right: 24px; background: rgba(250, 247, 240, 0.98); border: 1px solid rgba(28,18,8,0.08); border-radius: 24px; padding: 18px 20px; box-shadow: var(--shadow); }
.mobile-menu a { display: block; margin-bottom: 16px; font-weight: 600; color: var(--ink); }
.countdown-bar { position: sticky; top: 82px; margin: 0 auto; z-index: 90; background: #1c1208; color: #fff; border-radius: 20px; padding: 16px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 36px; box-shadow: 0 16px 40px rgba(28, 18, 8, 0.18); }
.countdown-bar .countdown-item { text-align: center; min-width: 72px; }
.countdown-bar .countdown-value { font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; letter-spacing: 0.02em; }
.countdown-bar small { display: block; margin-top: 6px; color: rgba(255,255,255,0.8); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; }
.countdown-badge { background: var(--terra); color: #fff; padding: 10px 16px; border-radius: 999px; font-weight: 700; font-size: 0.84rem; text-transform: uppercase; letter-spacing: 0.14em; }
.hero { position: relative; overflow: hidden; padding: 160px 0 120px; }
.hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 20% 20%, rgba(200, 114, 74, 0.16), transparent 24%), radial-gradient(circle at 80% 15%, rgba(90, 122, 74, 0.12), transparent 20%); pointer-events: none; }
.hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 72px; align-items: center; position: relative; z-index: 1; }
.hero-copy { max-width: 620px; }
.hero-copy .badge { display: inline-flex; align-items: center; gap: 10px; background: rgba(200,114,74,0.11); border: 1px solid rgba(200,114,74,0.18); padding: 12px 18px; border-radius: 999px; font-size: 0.92rem; color: var(--ink); margin-bottom: 28px; }
.hero-copy h1 { margin: 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(3rem, 4.5vw, 4.6rem); line-height: 0.95; letter-spacing: -0.04em; color: var(--ink); }
.hero-copy h1 em { font-style: italic; color: var(--terra); }
.hero-copy p { margin: 26px 0 34px; max-width: 560px; font-size: 1.05rem; line-height: 1.9; color: rgba(28,18,8,0.8); }
.hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
.hero-actions .ghost { border: 1px solid rgba(28,18,8,0.18); background: transparent; color: var(--ink); }
.hero-actions button { border-radius: 999px; padding: 14px 24px; font-weight: 700; border: none; transition: all 0.25s ease; }
.hero-actions button:hover { transform: translateY(-1px); }
.hero-stats { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 18px; margin-top: 42px; }
.stat-card { background: rgba(255,255,255,0.76); border: 1px solid rgba(28,18,8,0.08); border-radius: 28px; padding: 24px 26px; box-shadow: var(--shadow); }
.stat-card strong { display: block; font-size: 1.55rem; font-family: 'Cormorant Garamond', serif; margin-bottom: 10px; color: var(--terra); }
.stat-card span { color: rgba(28,18,8,0.8); line-height: 1.8; }
.hero-visual { position: relative; min-height: 520px; display: grid; gap: 22px; }
.hero-visual .panel { background: white; border-radius: 28px; box-shadow: var(--shadow); overflow: hidden; border: 1px solid rgba(28,18,8,0.08); }
.hero-visual .panel img { height: 260px; object-fit: cover; width: 100%; }
.hero-visual .panel .panel-copy { padding: 22px; }
.hero-visual .panel h3 { margin: 0 0 12px; font-size: 1.3rem; font-family: 'Cormorant Garamond', serif; color: var(--ink); }
.hero-visual .panel p { margin: 0; color: rgba(28,18,8,0.78); line-height: 1.75; }
.section { padding: 96px 0; }
.section-header { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-bottom: 42px; }
.section-header h2 { margin: 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(2.2rem, 2.6vw, 2.85rem); }
.section-header p { margin: 0; color: rgba(28,18,8,0.76); max-width: 560px; }
.steps-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 24px; }
.step-card { position: relative; background: var(--card); border-radius: 28px; padding: 34px 28px; min-height: 240px; box-shadow: var(--shadow); overflow: hidden; }
.step-card::after { content: attr(data-step); position: absolute; right: 22px; top: 12px; font-size: 6.5rem; color: rgba(28,18,8,0.08); font-family: 'Cormorant Garamond', serif; line-height: 1; }
.step-card h3 { margin: 0 0 18px; font-size: 1.35rem; }
.step-card p { margin: 0; line-height: 1.8; color: rgba(28,18,8,0.78); }
.job-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 24px; margin-top: 24px; }
.job-card { background: var(--card); border-radius: 28px; padding: 28px; box-shadow: var(--shadow); border: 1px solid rgba(28,18,8,0.08); }
.job-card h3 { margin: 0 0 14px; font-size: 1.25rem; }
.job-card ul { list-style: none; margin: 0; padding: 0; color: rgba(28,18,8,0.82); line-height: 1.8; }
.job-card li { margin-bottom: 10px; }
.village-grid, .testimonial-grid, .select-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 24px; }
.village-card, .testimonial-card, .select-card { background: #fff; border-radius: 28px; border: 1px solid rgba(28,18,8,0.08); overflow: hidden; box-shadow: var(--shadow); }
.village-card img { height: 200px; width: 100%; object-fit: cover; }
.village-card .village-body { padding: 24px; }
.village-card .village-title { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.village-card .village-title h3 { margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; color: var(--terra); }
.village-card .village-title span { color: rgba(28,18,8,0.72); font-size: 0.95rem; }
.village-card .badge { display: inline-flex; background: rgba(200,114,74,0.1); color: var(--terra); border-radius: 999px; padding: 8px 14px; font-size: 0.9rem; margin-bottom: 14px; }
.village-card .village-body p { margin: 0 0 14px; color: rgba(28,18,8,0.78); line-height: 1.75; }
.village-card .job-section { margin-bottom: 18px; }
.village-card .job-label { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; color: var(--terra); margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.06em; font-size: 0.9rem; }
.village-card .jobs-list { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
.village-card .job-pill { padding: 8px 12px; background: rgba(90,122,74,0.08); color: var(--olive); font-size: 0.88rem; border-radius: 999px; }
.village-card ul { list-style: none; margin: 0; padding: 0; color: rgba(28,18,8,0.78); line-height: 1.8; }
.village-card button { width: 100%; margin-top: 20px; border: none; background: var(--olive); color: #fff; padding: 14px 18px; border-radius: 999px; font-weight: 700; }
.testimonial-card { padding: 30px; position: relative; min-height: 300px; }
.testimonial-card::before { content: '“'; position: absolute; top: 18px; left: 22px; font-family: 'Cormorant Garamond', serif; font-size: 5.5rem; color: rgba(28,18,8,0.14); }
.testimonial-card p { margin: 0 0 22px; line-height: 1.8; color: rgba(28,18,8,0.85); }
.testimonial-author { display: flex; align-items: center; gap: 16px; }
.avatar { display: grid; place-items: center; width: 58px; height: 58px; border-radius: 50%; color: #fff; font-weight: 700; font-size: 1rem; flex-shrink: 0; }
.author-meta { display: grid; gap: 4px; }
.author-meta strong { font-size: 0.95rem; }
.author-meta span { color: rgba(28,18,8,0.7); font-size: 0.88rem; }
.stars { display: flex; gap: 4px; margin-top: 6px; }
.stars span { font-size: 0.92rem; color: #d4a05b; }
.footer { background: var(--ink); color: #f7ede2; padding: 64px 0 24px; }
.footer-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 24px; max-width: 1180px; margin: 0 auto; padding: 0 24px; }
.footer h3 { margin-top: 0; font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; }
.footer a { color: #f7ede2; text-decoration: none; }
.footer a:hover { text-decoration: underline; }
.footer-bottom { border-top: 1px solid rgba(247,234,226,0.16); margin-top: 32px; padding-top: 24px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: center; }
.fab { position: fixed; right: 22px; bottom: 22px; width: 64px; height: 64px; border-radius: 50%; background: #25d366; display: grid; place-items: center; color: #fff; border: none; box-shadow: 0 18px 42px rgba(37,211,102,0.28); animation: float 4s ease-in-out infinite; z-index: 120; }
.page-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem, 2.8vw, 3rem); margin: 0 0 22px; }
.info-card { background: rgba(255,255,255,0.95); border-radius: 28px; border: 1px solid rgba(28,18,8,0.08); padding: 32px; box-shadow: var(--shadow); }
.page-section { margin-bottom: 42px; }
.select-card { padding: 24px; cursor: pointer; transition: transform 0.25s ease, border-color 0.25s ease; }
.select-card:hover { transform: translateY(-2px); }
.select-card.active { border-color: var(--terra); box-shadow: 0 20px 38px rgba(200,114,74,0.12); }
.select-card h3 { margin: 0 0 12px; font-family: 'Cormorant Garamond', serif; color: var(--terra); }
.select-card p { margin: 0 0 10px; color: rgba(28,18,8,0.76); }
.select-card small { display: block; color: rgba(28,18,8,0.62); margin-bottom: 12px; }
.checkbox-row { display: flex; gap: 14px; align-items: flex-start; margin-top: 20px; }
.checkbox-row input { width: 20px; height: 20px; accent-color: var(--terra); margin-top: 4px; }
.checkbox-row label { display: block; color: rgba(28,18,8,0.85); font-weight: 600; }
.guarantees { list-style: none; margin: 16px 0 0; padding: 0; color: rgba(28,18,8,0.78); line-height: 1.8; }
.guarantees li { display: flex; gap: 12px; margin-bottom: 10px; }
.guarantees li::before { content: '✓'; color: var(--olive); font-weight: 700; }
.total-bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; background: var(--ink); color: #fff; border-radius: 22px; padding: 20px 24px; margin-top: 18px; }
.total-bar strong { font-size: 1.45rem; font-family: 'Cormorant Garamond', serif; }
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 24px; }
.field-group { display: grid; gap: 12px; }
.field-group label { color: rgba(28,18,8,0.85); font-weight: 600; }
.field-group input, .field-group select { width: 100%; border-radius: 16px; border: 1px solid rgba(28,18,8,0.14); padding: 14px 16px; background: #fff; color: var(--ink); }
.field-group select { appearance: none; }
.field-grid-full { grid-column: 1 / -1; }
.summary-card { display: grid; gap: 24px; }
.summary-section { background: rgba(255,255,255,0.95); border-radius: 24px; border: 1px solid rgba(28,18,8,0.08); padding: 24px; }
.summary-section h4 { margin: 0 0 14px; font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; }
.summary-section p, .summary-section li { margin: 0 0 10px; color: rgba(28,18,8,0.78); line-height: 1.8; }
.summary-section ul { list-style: none; margin: 0; padding: 0; }
.button-row { display: flex; gap: 16px; align-items: center; margin-top: 26px; flex-wrap: wrap; }
.button-row button, .button-row a { border-radius: 999px; background: var(--terra); color: #fff; border: none; padding: 14px 24px; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; }
.button-row .secondary, .secondary { border-radius: 999px; background: transparent; color: var(--ink); border: 1px solid rgba(28,18,8,0.14); padding: 14px 24px; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; }
.countdown-header { color: #fff; font-size: 0.82rem; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 12px; }
.progress-bar { display: flex; gap: 18px; align-items: center; margin-bottom: 28px; }
.progress-step { flex: 1; min-width: 0; display: grid; gap: 10px; }
.progress-line { position: relative; height: 4px; background: rgba(28,18,8,0.1); border-radius: 999px; overflow: hidden; }
.progress-line span { position: absolute; left: 0; top: 0; bottom: 0; width: 100%; background: linear-gradient(90deg, var(--terra), var(--olive)); }
.progress-pill { display: inline-flex; align-items: center; gap: 10px; background: var(--card); padding: 10px 14px; border-radius: 999px; border: 1px solid rgba(28,18,8,0.08); }
.progress-pill strong { color: var(--terra); }
.contact-block { display: grid; gap: 18px; }
.contact-block span { display: block; color: rgba(28,18,8,0.85); }
@media (max-width: 1024px) {
  .hero-grid { grid-template-columns: 1fr; }
  .hero-visual { min-height: auto; }
  .nav-links { gap: 18px; }
}
@media (max-width: 840px) {
  .main-container { padding: 0 18px; }
  .section-header { flex-direction: column; align-items: flex-start; }
  .steps-grid, .village-grid, .testimonial-grid, .select-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
  .form-grid { grid-template-columns: 1fr; }
  .progress-bar { flex-direction: column; align-items: stretch; }
  .progress-line { display: none; }
}
@media (max-width: 648px) {
  nav { padding: 14px 18px; }
  .nav-inner { gap: 12px; }
  .nav-links { display: none; }
  .hamburger { display: flex; }
  .mobile-menu { display: block; width: calc(100% - 48px); }
  .countdown-bar { top: 72px; }
  .hero { padding-top: 140px; }
  .steps-grid, .village-grid, .testimonial-grid, .select-grid { grid-template-columns: 1fr; }
  .hero-actions { flex-direction: column; }
  .hero-copy p { margin-bottom: 24px; }
  .section { padding: 72px 0; }
}
@media (max-width: 480px) {
  .countdown-bar { flex-wrap: wrap; justify-content: center; text-align: center; }
  .countdown-bar .countdown-item { min-width: 64px; }
  .hero-copy h1 { font-size: 2.8rem; }
  .hero-visual .panel img { height: 220px; }
  .testimonials { padding-bottom: 28px; }
  .footer-grid { grid-template-columns: 1fr; }
}
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
`;

function useCountdown(targetDate) {
  const [count, setCount] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    function update() {
      const now = new Date();
      const distance = Math.max(0, targetDate.getTime() - now.getTime());
      const d = Math.floor(distance / (1000 * 60 * 60 * 24));
      const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
      const m = Math.floor((distance / (1000 * 60)) % 60);
      const s = Math.floor((distance / 1000) % 60);
      setCount({ d, h, m, s });
    }
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);
  return count;
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}

function App() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedVillageId, setSelectedVillageId] = useState(VILLAGES[0].id);
  const [selectedPackId, setSelectedPackId] = useState(PACKS[0].id);
  const [eliteOption, setEliteOption] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullname: "",
    age: "",
    nationality: "",
    familyStatus: "Seul",
    children: "0",
    currentJob: "",
    experience: "1",
    sector: "",
    passport: "Oui",
    departure: "",
    visaRefused: "Non",
    refusalYear: "",
  });
  const countdown = useCountdown(DEADLINE);
  const scrolled = useScrolled();

  const selectedVillage = VILLAGES.find((item) => item.id === selectedVillageId) || VILLAGES[0];
  const selectedPack = PACKS.find((pack) => pack.id === selectedPackId) || PACKS[0];
  const totalAmount = selectedVillage.price + selectedPack.price + (eliteOption ? 450 : 0);

  function nav(target) {
    setPage(target);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setField(key, value) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  function buildWALink() {
    const message = `*Bonjour ! Je souhaite postuler pour le programme d'installation rurale.*\n\n*📍 VILLAGE SÉLECTIONNÉ*\n• Nom : ${selectedVillage.name}\n• Région : ${selectedVillage.region}\n• Option Visa/Accompagnement Élite : ${eliteOption ? "Oui" : "Non"}\n\n*👤 INFORMATIONS PERSONNELLES*\n• Nom complet : ${formData.fullname || "-"}\n• Âge : ${formData.age || "-"} ans\n• Nationalité : ${formData.nationality || "-"}\n• Situation familiale : ${formData.familyStatus} (${formData.children} enfants)\n\n*💼 PROFIL PROFESSIONNEL*\n• Métier actuel : ${formData.currentJob || "-"}\n• Expérience : ${formData.experience || "-"} ans\n• Secteur visé : ${formData.sector || "-"}\n\n*🛂 LOGISTIQUE*\n• Passeport valide : ${formData.passport}\n• Date de départ souhaitée : ${formData.departure || "-"}\n• Refus de visa antérieur : ${formData.visaRefused}${formData.visaRefused === "Oui" ? ` (${formData.refusalYear || "année"})` : ""}\n\n*💳 TOTAL À PAYER : ${totalAmount} €*\n(Je souhaite discuter des modalités de paiement disponibles)`;
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  }

  function renderHome() {
    return (
      <>
        <section className="hero">
          <div className="main-container hero-grid">
            <div className="hero-copy">
              <span className="badge">PROGRAMME D'INSTALLATION RURALE · ESPAGNE</span>
              <h1>
                Et si votre nouvelle vie commençait dans un village
                <br />qui a besoin de vous ?
              </h1>
              <p>
                PuebloDigital met en relation des entrepreneurs, télétravailleurs et familles avec des communes rurales espagnoles qui offrent opportunités, logement et qualité de vie.
              </p>
              <div className="hero-actions">
                <button className="cta-button" onClick={() => nav("inscription")}>Postuler maintenant</button>
                <button className="ghost" onClick={() => nav("communes")}>Villages</button>
              </div>
              <div className="hero-stats">
                <div className="stat-card">
                  <strong>+150</strong>
                  <span>familles africaines installées</span>
                </div>
                <div className="stat-card">
                  <strong>10</strong>
                  <span>villages partenaires sélectionnés</span>
                </div>
                <div className="stat-card">
                  <strong>97%</strong>
                  <span>de satisfaction après la transition</span>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="panel">
                <img src={selectedVillage.img} alt={`${selectedVillage.name} village`} />
                <div className="panel-copy">
                  <h3>{selectedVillage.emoji} {selectedVillage.name}, {selectedVillage.region}</h3>
                  <p>{selectedVillage.opportunity}</p>
                </div>
              </div>
              <div className="panel">
                <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?fit=crop&w=900&q=80" alt="Espagne rurale" />
                <div className="panel-copy">
                  <h3>Nouvelle opportunité</h3>
                  <p>Le village offre un cadre sûr, l'accès à l'éducation et un accompagnement construit pour votre réussite.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="main-container">
            <div className="section-header">
              <div>
                <h2>Métiers disponibles</h2>
                <p>Chaque case présente un groupe de métiers proches par champ lexical.</p>
              </div>
            </div>
            <div className="job-grid">
              {JOB_GROUPS.map((group) => (
                <div className="job-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.jobs.map((job) => (
                      <li key={job}>{job}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="main-container">
            <div className="section-header">
              <div>
                <h2>Comment se déroule votre transition ?</h2>
                <p>Un parcours clair, humain et sécurisé pour passer du projet à l'installation.</p>
              </div>
            </div>
            <div className="steps-grid">
              <div className="step-card" data-step="01">
                <h3>📋 Candidature en ligne</h3>
                <p>Remplissez votre dossier, choisissez votre village et vos options pour une première sélection rapide.</p>
              </div>
              <div className="step-card" data-step="02">
                <h3>🤝 Entretien & Validation</h3>
                <p>Un entretien personnalisé confirme vos objectifs et nous prépare à vous jumeler avec le bon village.</p>
              </div>
              <div className="step-card" data-step="03">
                <h3>✈️ Installation & Nouvelle vie</h3>
                <p>Votre arrivée est accompagnée : logement, logement, contrat et premiers pas dans la communauté.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="main-container">
            <div className="section-header">
              <div>
                <h2>Nos villages phares</h2>
                <p>Chacun propose une opportunité économique concrète avec un style de vie adapté aux familles africaines.</p>
              </div>
            </div>
            <div className="village-grid">
              {VILLAGES.slice(0, 4).map((village) => (
                <div className="village-card" key={village.id}>
                  <img src={village.img} alt={village.name} />
                  <div className="village-body">
                    <div className="village-title">
                      <h3>{village.emoji} {village.name}</h3>
                      <span>{village.region}</span>
                    </div>
                    <span className="badge">{village.highlight}</span>
                    <p><strong>{village.opportunity}</strong></p>
                    <div className="job-section">
                      <div className="job-label">👩‍🌾 MÉTIERS RECHERCHÉS</div>
                      <div className="jobs-list">
                        {village.jobs.split(",").slice(0, 3).map((job) => (
                          <span className="job-pill" key={job.trim()}>{job.trim()}</span>
                        ))}
                      </div>
                    </div>
                    <ul>
                      {village.perks.map((perk) => <li key={perk}>{perk}</li>)}
                    </ul>
                    <button onClick={() => { setSelectedVillageId(village.id); nav("inscription"); }}>Postuler pour {village.name} →</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="section-actions" style={{ textAlign: "center", marginTop: "24px" }}>
              <button className="secondary" onClick={() => nav("communes")}>Voir les 10 villages →</button>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="main-container">
            <div className="section-header">
              <div>
                <h2>Ce que disent nos pionniers</h2>
                <p>Des parcours réels, des familles africaines qui ont trouvé un nouveau souffle en Espagne rurale.</p>
              </div>
            </div>
            <div className="testimonial-grid">
              {TESTIMONIALS.map((item) => (
                <div className="testimonial-card" key={item.name}>
                  <p>{item.text}</p>
                  <div className="testimonial-author">
                    <div className="avatar" style={{ background: item.color }}>
                      {item.photo ? <img src={item.photo} alt={item.name} /> : item.initials}
                    </div>
                    <div className="author-meta">
                      <strong>{item.name}</strong>
                      <span>{item.origin}</span>
                      <div className="stars">{Array.from({ length: item.stars }).map((_, index) => <span key={index}>★</span>)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  function renderCommunes() {
    return (
      <section className="section">
        <div className="main-container">
          <div className="section-header">
            <div>
              <h2>Catalogue des villages</h2>
              <p>Chaque village est une opportunité unique pour travailler, vivre et construire un avenir stable.</p>
            </div>
          </div>
          <div className="village-grid">
            {VILLAGES.map((village) => (
              <div className="village-card" key={village.id}>
                <img src={village.img} alt={village.name} />
                <div className="village-body">
                  <div className="village-title">
                    <h3>{village.emoji} {village.name}</h3>
                    <span>{village.region}</span>
                  </div>
                  <span className="badge">{village.highlight}</span>
                  <p><strong>{village.opportunity}</strong></p>
                  <div className="job-section">
                    <div className="job-label">👩‍🌾 MÉTIERS RECHERCHÉS</div>
                    <div className="jobs-list">
                      {village.jobs.split(",").map((job) => (
                        <span className="job-pill" key={job.trim()}>{job.trim()}</span>
                      ))}
                    </div>
                  </div>
                  <ul>
                    {village.perks.map((perk) => <li key={perk}>{perk}</li>)}
                  </ul>
                  <button onClick={() => { setSelectedVillageId(village.id); nav("inscription"); }}>Postuler pour {village.name} →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function renderInscription() {
    const stepPercentage = currentStep === 1 ? 33 : currentStep === 2 ? 66 : 100;
    return (
      <section className="section">
        <div className="main-container">
          <div className="section-header">
            <div>
              <h2>Inscription</h2>
              <p>Faites votre demande, nous préparons votre dossier et générons le message WhatsApp pour valider votre projet.</p>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-step">
              <div className="progress-pill">01</div>
              <div>Village & Pack</div>
            </div>
            <div className="progress-line"><span style={{ width: `${stepPercentage}%` }} /></div>
            <div className="progress-step">
              <div className="progress-pill">02</div>
              <div>Profil entrepreneur</div>
            </div>
            <div className="progress-line"><span style={{ width: `${stepPercentage > 33 ? stepPercentage - 33 : 0}%` }} /></div>
            <div className="progress-step">
              <div className="progress-pill">03</div>
              <div>Récapitulatif</div>
            </div>
          </div>
          {currentStep === 1 && (
            <div className="summary-card">
              <div className="page-section">
                <div className="page-title">Choisissez votre village</div>
                <div className="select-grid">
                  {VILLAGES.map((village) => (
                    <div
                      key={village.id}
                      className={`select-card ${selectedVillageId === village.id ? "active" : ""}`}
                      onClick={() => setSelectedVillageId(village.id)}
                    >
                      <h3>{village.emoji} {village.name}</h3>
                      <p>{village.region}</p>
                      <small>{village.jobs.split(",")[0].trim()}</small>
                      <p><strong>{village.price} €</strong></p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="page-section">
                <div className="page-title">Pack Élite & garanties</div>
                <div className="info-card">
                  <div className="checkbox-row">
                    <input
                      id="eliteOption"
                      type="checkbox"
                      checked={eliteOption}
                      onChange={(event) => setEliteOption(event.target.checked)}
                    />
                    <label htmlFor="eliteOption">Pack Élite (+450€) - Prise en charge totale</label>
                  </div>
                  <ul className="guarantees">
                    <li>Contrat de travail garanti avant le départ</li>
                    <li>Frais de visa pris en charge à 100%</li>
                    <li>Billet d’avion aller inclus</li>
                    <li>Remboursement intégral à l’arrivée</li>
                    <li>Accompagnement téléphonique 7j/7</li>
                  </ul>
                </div>
              </div>
              <div className="total-bar">
                <span>Montant actuel</span>
                <strong>{totalAmount} €</strong>
              </div>
              <div className="button-row">
                <button onClick={() => setCurrentStep(2)}>Étape suivante</button>
                <button className="secondary" onClick={() => nav("home")}>Retour à l'accueil</button>
              </div>
            </div>
          )}
          {currentStep === 2 && (
            <div className="summary-card">
              <div className="page-title">Profil entrepreneur</div>
              <div className="info-card">
                <div className="form-grid">
                  <div className="field-group">
                    <label>Nom complet</label>
                    <input value={formData.fullname} onChange={(e) => setField("fullname", e.target.value)} placeholder="Nom et prénom" />
                  </div>
                  <div className="field-group">
                    <label>Âge</label>
                    <input type="number" min="18" value={formData.age} onChange={(e) => setField("age", e.target.value)} placeholder="Âge" />
                  </div>
                  <div className="field-group">
                    <label>Nationalité</label>
                    <input value={formData.nationality} onChange={(e) => setField("nationality", e.target.value)} placeholder="Pays" />
                  </div>
                  <div className="field-group">
                    <label>Situation familiale</label>
                    <select value={formData.familyStatus} onChange={(e) => setField("familyStatus", e.target.value)}>
                      <option>Seul</option>
                      <option>En famille</option>
                    </select>
                  </div>
                  <div className="field-group">
                    <label>Nombre d'enfants</label>
                    <input type="number" min="0" value={formData.children} onChange={(e) => setField("children", e.target.value)} />
                  </div>
                  <div className="field-group">
                    <label>Métier actuel</label>
                    <input value={formData.currentJob} onChange={(e) => setField("currentJob", e.target.value)} placeholder="Ex: Agriculteur, Enseignant" />
                  </div>
                  <div className="field-group">
                    <label>Années d’expérience</label>
                    <select value={formData.experience} onChange={(e) => setField("experience", e.target.value)}>
                      {Array.from({ length: 20 }, (_, index) => index + 1).map((year) => (
                        <option key={year} value={year}>{year} ans</option>
                      ))}
                    </select>
                  </div>
                  <div className="field-group field-grid-full">
                    <label>Secteur d’activité visé</label>
                    <input value={formData.sector} onChange={(e) => setField("sector", e.target.value)} placeholder="Ex: tourisme, agriculture" />
                  </div>
                  <div className="field-group">
                    <label>Passeport valide</label>
                    <select value={formData.passport} onChange={(e) => setField("passport", e.target.value)}>
                      <option>Oui</option>
                      <option>Non</option>
                    </select>
                  </div>
                  <div className="field-group">
                    <label>Date de départ souhaitée</label>
                    <input type="date" value={formData.departure} onChange={(e) => setField("departure", e.target.value)} />
                  </div>
                  <div className="field-group">
                    <label>Avez-vous déjà eu un refus de visa ?</label>
                    <select value={formData.visaRefused} onChange={(e) => setField("visaRefused", e.target.value)}>
                      <option>Non</option>
                      <option>Oui</option>
                    </select>
                  </div>
                  {formData.visaRefused === "Oui" && (
                    <div className="field-group">
                      <label>Année du refus</label>
                      <input value={formData.refusalYear} onChange={(e) => setField("refusalYear", e.target.value)} placeholder="YYYY" />
                    </div>
                  )}
                </div>
              </div>
              <div className="button-row">
                <button onClick={() => setCurrentStep(3)}>Étape suivante</button>
                <button className="secondary" onClick={() => setCurrentStep(1)}>Retour</button>
              </div>
            </div>
          )}
          {currentStep === 3 && (
            <div className="summary-card">
              <div className="page-title">Récapitulatif</div>
              <div className="summary-section">
                <h4>Village & Pack</h4>
                <p><strong>{selectedVillage.name}</strong> — {selectedVillage.region}</p>
                <p>Option Visa/Élite : {eliteOption ? "Oui" : "Non"}</p>
                <p>Montant village : {selectedVillage.price} €</p>
                <p>Montant pack choisi : {selectedPack.price} €</p>
                {eliteOption && <p>Pack Élite : 450 €</p>}
              </div>
              <div className="summary-section">
                <h4>Profil</h4>
                <p>Nom complet : {formData.fullname || "-"}</p>
                <p>Âge : {formData.age || "-"} ans</p>
                <p>Nationalité : {formData.nationality || "-"}</p>
                <p>Situation familiale : {formData.familyStatus} ({formData.children} enfants)</p>
                <p>Métier actuel : {formData.currentJob || "-"}</p>
                <p>Expérience : {formData.experience || "-"} ans</p>
                <p>Secteur : {formData.sector || "-"}</p>
              </div>
              <div className="summary-section">
                <h4>Logistique</h4>
                <p>Passeport valide : {formData.passport}</p>
                <p>Date de départ souhaitée : {formData.departure || "-"}</p>
                <p>Refus de visa antérieur : {formData.visaRefused} {formData.visaRefused === "Oui" ? `(${formData.refusalYear || "année"})` : ""}</p>
              </div>
              <div className="total-bar" style={{ marginTop: 0 }}>
                <span>Total final</span>
                <strong>{totalAmount} €</strong>
              </div>
              <a className="cta-button" href={buildWALink()} target="_blank" rel="noreferrer">Envoyer ma candidature</a>
              <div className="button-row">
                <button className="secondary" onClick={() => setCurrentStep(2)}>Modifier</button>
                <button onClick={() => nav("home")}>Retour à l'accueil</button>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  function renderContact() {
    return (
      <section className="section">
        <div className="main-container">
          <div className="section-header">
            <div>
              <h2>Contact</h2>
              <p>Parlez-nous de votre projet, nous préparons votre dossier et prenons contact dès que possible.</p>
            </div>
          </div>
          <div className="contact-block">
            <div className="info-card">
              <p><strong>WhatsApp</strong> : <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">+34 604 212 520</a></p>
              <p><strong>Adresse</strong> : Bureau mobile, Espagne rurale</p>
              <p>Nous sommes disponibles pour répondre à vos questions et vous aider à préparer votre départ.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="main-container nav-inner">
          <a className="logo" href="#home" onClick={(e) => { e.preventDefault(); nav("home"); }}>
            <span>🏘️</span>
            <div>PuebloDigital</div>
          </a>
          <div className="nav-links">
            <a href="#home" onClick={(e) => { e.preventDefault(); nav("home"); }}>ACCUEIL</a>
            <a href="#villages" onClick={(e) => { e.preventDefault(); nav("communes"); }}>VILLAGES</a>
          </div>
          <button className="cta-button" onClick={() => nav("inscription")}>Lancer mon projet →</button>
          <button className="hamburger" onClick={() => setMenuOpen((open) => !open)}>
            <span />
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            <a href="#home" onClick={(e) => { e.preventDefault(); nav("home"); }}>ACCUEIL</a>
            <a href="#villages" onClick={(e) => { e.preventDefault(); nav("communes"); }}>VILLAGES</a>
          </div>
        )}
      </nav>
      <div style={{ height: "84px" }} />
      <div className="main-container">
        <div className="countdown-bar">
          <div className="countdown-header">CLÔTURE DES CANDIDATURES</div>
          <div className="countdown-item">
            <div className="countdown-value">{countdown.d}</div>
            <small>Jours</small>
          </div>
          <div className="countdown-item">
            <div className="countdown-value">{String(countdown.h).padStart(2, "0")}</div>
            <small>Heures</small>
          </div>
          <div className="countdown-item">
            <div className="countdown-value">{String(countdown.m).padStart(2, "0")}</div>
            <small>Minutes</small>
          </div>
          <div className="countdown-item">
            <div className="countdown-value">{String(countdown.s).padStart(2, "0")}</div>
            <small>Secondes</small>
          </div>
          <div className="countdown-badge">Session Automne 2025</div>
        </div>
      </div>
      {page === "home" && renderHome()}
      {page === "communes" && renderCommunes()}
      {page === "inscription" && renderInscription()}
      {page === "contact" && renderContact()}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h3>Pueblo Digital</h3>
            <p>Programme haute qualité pour les candidats africains qui construisent une nouvelle vie dans l'Espagne rurale.</p>
          </div>
          <div>
            <h3>Navigation</h3>
            <p><a href="#home" onClick={(e) => { e.preventDefault(); nav("home"); }}>Accueil</a></p>
            <p><a href="#villages" onClick={(e) => { e.preventDefault(); nav("communes"); }}>Villages</a></p>
            <p><a href="#contact" onClick={(e) => { e.preventDefault(); nav("contact"); }}>Contact</a></p>
          </div>
          <div>
            <h3>Légal</h3>
            <p>Mentions légales</p>
            <p>Protection des données</p>
            <p>Conditions d'utilisation</p>
          </div>
          <div>
            <h3>Contact</h3>
            <p>WhatsApp : <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">+34 604 212 520</a></p>
            <p>Équipe disponible pour vous aider et préparer votre voyage.</p>
          </div>
        </div>
        <div className="footer-bottom main-container">
          <span>© 2025 Pueblo Digital. Tous droits réservés.</span>
          <span>Instagram • Facebook • LinkedIn</span>
        </div>
      </footer>
      <a className="fab" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="Contact WhatsApp">📱</a>
    </>
  );
}

export default App;
