# FitProgram 🏋️‍♂️

**L'IA qui crée ton programme sportif sur mesure en quelques secondes.**

FitProgram est une application SaaS de fitness qui utilise l'intelligence artificielle pour générer des programmes d'entraînement personnalisés adaptés à vos objectifs, votre niveau et votre équipement disponible.

## ✨ Fonctionnalités

- 🤖 **Génération IA** - Programmes personnalisés créés par OpenAI
- 📊 **Suivi de progression** - Historique complet et statistiques
- 🎯 **Objectifs variés** - Perte de poids, prise de muscle, remise en forme...
- 🏠 **Flexibilité équipement** - Du poids du corps à la salle complète
- 🎬 **Vidéos de démonstration** - Exécution parfaite des exercices
- 💳 **Abonnements flexibles** - Gratuit, Premium et Ultra

## 🛠️ Stack Technique

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui
- **Auth & Database**: Supabase (Postgres + Auth)
- **Paiements**: Stripe
- **IA**: OpenAI API
- **Tests**: Vitest + Testing Library
- **Validation**: Zod

## 🚀 Installation

### Prérequis

- Node.js 18+
- npm ou yarn
- Compte Supabase
- Compte Stripe
- Clé API OpenAI

### Étapes

1. **Cloner le repository**
```bash
git clone https://github.com/votre-username/fitprogram.git
cd fitprogram
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**
```bash
cp .env.example .env.local
# Éditer .env.local avec vos clés
```

4. **Configurer Supabase**
   - Créer un projet sur [supabase.com](https://supabase.com)
   - Exécuter les migrations SQL (voir `/supabase/migrations/`)
   - Copier les clés dans `.env.local`

5. **Configurer Stripe**
   - Créer un compte sur [stripe.com](https://stripe.com)
   - Créer les produits et prix (Premium: 9.99€/mois, Ultra: 14.99€/mois)
   - Copier les clés dans `.env.local`
   - Configurer le webhook vers `/api/stripe/webhook`

6. **Lancer le serveur de développement**
```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## 📁 Structure du Projet

```
src/
├── app/                    # Routes Next.js App Router
│   ├── (auth)/            # Routes d'authentification
│   ├── (authenticated)/   # Routes protégées (dashboard)
│   ├── (public)/          # Pages publiques (marketing)
│   └── api/               # API Routes
│       ├── ai/            # Endpoints IA
│       └── stripe/        # Webhooks Stripe
├── components/            # Composants React
│   └── ui/               # Composants shadcn/ui
├── lib/                   # Utilitaires et configurations
│   ├── supabase/         # Clients Supabase
│   ├── config.ts         # Configuration app
│   ├── stripe.ts         # Configuration Stripe
│   ├── utils.ts          # Fonctions utilitaires
│   └── validations.ts    # Schémas Zod
└── test/                  # Configuration tests
```

## 🧪 Tests

```bash
# Lancer les tests en mode watch
npm run test

# Lancer les tests une fois
npm run test:run

# Avec couverture
npm run test:coverage
```

## 📝 Scripts Disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Démarrer en production |
| `npm run lint` | Linter ESLint |
| `npm run test` | Tests Vitest (watch) |
| `npm run test:run` | Tests une seule fois |
| `npm run test:coverage` | Tests avec couverture |

## 🔒 Sécurité

- Authentification via Supabase Auth
- Row Level Security (RLS) sur toutes les tables
- Webhooks Stripe signés
- Variables d'environnement sécurisées
- Validation des données avec Zod

## 📊 Plans d'abonnement

| Plan | Prix | Fonctionnalités |
|------|------|-----------------|
| **Gratuit** | 0€ | 1 programme/mois, exercices de base |
| **Premium** | 9.99€/mois | Programmes illimités, adaptation IA |
| **Ultra** | 14.99€/mois | Tout Premium + coach IA avancé |

## 🤝 Contribution

Les contributions sont les bienvenues ! Voir [CONTRIBUTING.md](CONTRIBUTING.md) pour les guidelines.

## 📄 Licence

MIT License - voir [LICENSE](LICENSE)

## 📞 Support

- Email: support@fitprogram.ai
- Twitter: [@fitprogram](https://twitter.com/fitprogram)
- Instagram: [@fitprogram](https://instagram.com/fitprogram)

---

Fait avec ❤️ par l'équipe FitProgram
