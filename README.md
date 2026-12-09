# FinMate

[![Frontend CI](https://github.com/Ervinbara/bank-quest/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/Ervinbara/bank-quest/actions/workflows/frontend-ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%7C%20Edge%20Functions-3FCF8E?logo=supabase&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-Billing-635BFF?logo=stripe&logoColor=white)

**SaaS de qualification client pour conseillers financiers.** Le conseiller envoie un questionnaire à son client avant le rendez-vous ; FinMate calcule un score, fait ressortir les priorités et prépare la relance.

🔗 **Démo en ligne : [finmate-advisor.vercel.app](https://finmate-advisor.vercel.app)** · [fiche exemple et questionnaire client](https://finmate-advisor.vercel.app/demo)

![Page d'accueil FinMate](docs/screenshots/home.png)

## Fonctionnalités

- **Questionnaires clients** envoyés par lien d'invitation sécurisé (token), avec banque de questions et modèles personnalisables
- **Scoring et fiche client** : historique des réponses, timeline de suivi, alertes de relance
- **Tableau de bord analytique** du suivi commercial
- **Abonnements Stripe** (offre gratuite + 3 offres payantes) : checkout, portail client, webhooks et quotas par plan (clients, emails)
- **Interface bilingue FR / EN**, avec traduction automatique des questions (DeepL / LibreTranslate / Google, avec repli et plafond mensuel)
- **Conformité RGPD** : consentements horodatés, journal d'audit, export JSON des données, suppression de compte
- **PWA installable** et application Android packagée en TWA pour le Play Store

![Fiche exemple : score, priorités et suivi sur trois rendez-vous](docs/screenshots/demo.png)

## Stack technique

| Couche | Technologies |
|---|---|
| Frontend | React 19, Vite 7, React Router 7, Tailwind CSS, Alegreya Sans auto-hébergée |
| Backend | Supabase : PostgreSQL, Auth (email + Google OAuth), Row Level Security, Edge Functions (Deno / TypeScript) |
| Paiement | Stripe Checkout, Customer Portal, webhooks |
| Email | Mailjet / Brevo (fournisseurs interchangeables) |
| Mobile | PWA (vite-plugin-pwa) + Trusted Web Activity (Bubblewrap) |
| CI | GitHub Actions : lint + build, audit RLS et tests de flux critiques planifiés |

## Points d'architecture

- **Sécurité au niveau de la base** : chaque table métier est protégée par des politiques RLS Postgres. Un script d'audit (`supabase/sql/rls_audit_ci.sql`) bloque la CI si une table est exposée.
- **Logique sensible côté serveur** : paiement, envoi d'emails, soumission publique du quiz et suppression de compte passent par des Edge Functions, jamais par le client.
- **Schéma versionné** : 28 migrations SQL incrémentales (`supabase/migrations`).
- **Découpage du bundle** : les pages sont chargées à la demande (`React.lazy`), seule la page d'accueil est dans le bundle initial.

```
bank-quest/
├── frontend/              # Application React (Vite)
│   ├── src/
│   │   ├── pages/         # Pages publiques, auth et dashboard
│   │   ├── components/    # Composants UI
│   │   ├── services/      # Accès Supabase et Edge Functions
│   │   ├── contexts/      # Auth et langue
│   │   └── data/          # Questionnaires, scénarios, guides
│   ├── android-twa/       # Projet Android (Trusted Web Activity)
│   └── scripts/           # Tests de flux critiques, assetlinks
├── supabase/
│   ├── migrations/        # Schéma SQL + politiques RLS
│   ├── functions/         # Edge Functions (Stripe, email, quiz, traduction…)
│   └── sql/               # Requêtes d'audit RLS
└── docs/                  # Documentation technique et CI
```

## Lancer le projet en local

Prérequis : Node.js 20+ et un projet [Supabase](https://supabase.com).

```bash
git clone https://github.com/Ervinbara/bank-quest.git
cd bank-quest

# Base de données
npx supabase link --project-ref <project_ref>
npx supabase db push

# Frontend
cd frontend
cp .env.example .env.local   # renseigner VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY
npm install
npm run dev
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run lint` | ESLint |
| `npm run test:critical` | Tests des flux critiques contre un projet Supabase de test |

## Documentation

- [Documentation technique](docs/TECHNICAL.md) : variables d'environnement, déploiement des Edge Functions, routes, plans, RGPD, TWA
- [Configuration de la CI](docs/CI_SETUP.md)
- [Mise en place de Stripe](supabase/STRIPE_SETUP.md) · [Traduction](supabase/TRANSLATION_SETUP.md) · [Audit RLS](supabase/RLS_AUDIT.md)
- [Publication Play Store (TWA)](frontend/TWA_PLAYSTORE.md)

## Auteur

**Ervin Bara** — [GitHub](https://github.com/Ervinbara)
