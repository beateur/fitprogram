
# 📘 **SPÉCIFICATION PRODUIT COMPLÈTE — FitProgram**

*(SaaS Web – Générateur de programmes sportifs IA + vidéos)*

---

# 🧩 **SECTION 0 – Paramètres du projet**

* **Nom du projet :** FitProgram

* **Type :** SaaS B2C générateur de programmes sportifs personnalisés

* **Domaine :** Fitness, coaching digital, IA générative

* **Proposition de valeur :** Programme d’entraînement personnalisé instantané, vidéos intégrées, évolution automatique basée sur le feedback utilisateur.

* **Mission :** Rendre le coaching sportif personnalisé accessible, motivant et durable pour tous.

* **Positionnement :** Accessible, moderne, tech, coach digital bienveillant.

* **Audience cible :** Débutants, sportifs occasionnels, personnes reprenant le sport.

* **Zone :** France + Europe francophone

* **Langue :** Français (i18n prévu)

* **Devise :** EUR

* **Email :** [support@fitprogram.ai](mailto:support@fitprogram.ai)

* **Téléphone :** (non défini)

* **Domaine :** fitprogram.ai

* **Réseaux sociaux :** @fitprogram (IG, TikTok, YouTube, X)

* **Offres :** Freemium + Premium + Ultra

* **Modèle économique :** Abonnement mensuel / annuel

* **Paiement :** Stripe Checkout + Billing Portal

* **Stack front :** Next.js 14 + React + TS + Tailwind + Shadcn/ui

* **Stack back :** Supabase (Postgres + Auth + Storage + Edge Functions)

* **Hébergement :** Vercel (front) + Supabase (back)

* **Tests :** Vitest + Playwright

---

# 🧱 **SECTION 1 – Contexte & proposition de valeur**

### Nature du projet

Application web permettant de générer automatiquement des programmes d’entraînement personnalisés selon :

* objectif (perte de poids, remise en forme…)
* niveau
* matériel disponible
* contraintes physiques
* temps disponible
* feedback séance par séance

### Problème résolu

Absence de structure, difficulté à créer un programme cohérent, manque de motivation, manque de suivi, risque de se blesser par mauvaise sélection d’exercices.

### Proposition de valeur

* Programme généré instantanément par IA
* Vidéos d’exécution intégrées
* Adaptation automatique grâce au feedback utilisateur
* Interface simple, bienveillante, motivante
* Pas besoin de compétences sportives ou de coach humain

### Mission

Démocratiser le coaching sportif personnalisé via l’IA.

### Tagline

**« L’IA qui crée ton programme sportif sur mesure en quelques secondes. »**

### Segments utilisateur

* **Utilisateur standard** : cherche un plan clair, simple, efficace
* **Débutant fragilisé** : besoin d’un mode très doux et d’exercices low-impact
* **Sportif intermédiaire** : veut progresser avec une structure
* **Admin** : gère exercices, vidéos, templates, modération, analytics

---

# 🏢 **SECTION 2 – Informations opérationnelles**

Support : **[support@fitprogram.ai](mailto:support@fitprogram.ai)**
Disponibilité support : 24–48h ouvrées
Pages légales : CGU, CGV, Politique de confidentialité, IA & données.

Pas de logistique ni réservation.
Disponibilité du service : 24/7 (hébergement cloud).

---

# 💰 **SECTION 3 – Plans & tarification**

## ✔️ Plan Gratuit — 0€/mois

**Inclus :**

* 1 programme/mois
* 3 modifications maximum
* Bibliothèque limitée (20–30 exercices)
* Séance guidée simple
* Historique 30 jours
  **Limitations :**
* Pas d’adaptation automatique
* Catalogue limité
* Peu de variations

---

## ✔️ Plan Premium — 9,99€/mois ou 79,99€/an

**Inclus :**

* Programmes IA illimités
* Adaptation automatique semaine après semaine
* Catalogue complet (200+ exercices)
* Personnalisation avancée
* Statistiques détaillées
* Modifications illimitées
* Mises à jour IA continues

---

## ✔️ Plan Ultra — 14,99€/mois ou 119€/an

**Inclus :**

* Tout le Premium
* IA avancée (variations intelligentes, recommandations nutrition basiques)
* Variantes automatiques pour éviter stagnation
* Programmes spécialisés
* Export PDF
* Défis thématiques

---

# 📄 **Tarification technique (DB Metadata)**

Exemple plan JSONB :

```json
{
  "plan_code": "PREMIUM",
  "monthly_price_cents": 999,
  "yearly_price_cents": 7999,
  "limits": {
    "programs_per_month": "unlimited",
    "video_generation": "standard"
  }
}
```

---

# 🎨 **SECTION 4 – Contenu marketing & pages**

## **Page d’accueil**

### Hero

**H1 :** Ton programme d'entraînement, généré par IA.
**H2 :** Obtiens un plan sur-mesure en quelques secondes, vidéos incluses.
CTA : “Créer mon programme”, “Essayer gratuitement”

### Arguments

* 100% personnalisé
* Vidéos intégrées
* Adaptation automatique
* Sans jargon, sans prise de tête

### Comment ça marche (4 étapes)

1. Réponds à quelques questions
2. L’IA génère ton programme complet
3. Suis ta séance guidée avec vidéos
4. La progression s’adapte à toi

### Sections :

* Plans
* Témoignages
* FAQ
* Garantie “Motivation positive, jamais culpabilisante”

---

## **Pages marketing :**

* /a-propos
* /comment-ca-marche
* /plans
* /fonctionnalites
* /blog
* /debutants
* /ia-et-donnees
* /perte-de-poids
* /musculation-maison

Footer : navigation, support, newsletter, réseaux.

---

# 🔍 **SECTION 5 – SEO & métadonnées**

### Metadata Next.js

```ts
export const metadata = {
  title: "FitProgram – Programme sportif IA sur-mesure",
  description: "Génère ton programme sportif personnalisé en quelques secondes, avec vidéos et progression automatique.",
  keywords: ["fitness", "IA", "programme sportif", "musculation maison"],
  openGraph: {
    title: "FitProgram – Coaching IA",
    description: "Ton programme sur-mesure instantané.",
    url: "https://fitprogram.ai",
    siteName: "FitProgram"
  }
};
```

### Schema.org

Type : **SoftwareApplication**

### Sitemap

Routes : /, /plans, /comment-ca-marche, /a-propos, /blog, /login…

### Robots

Autoriser pages publiques
Désindexer /dashboard, /api, /admin

---

# 🖼️ **SECTION 6 – Assets**

Dans /public :

* logo.png, logo-dark.png
* hero-fitprogram.jpg
* feature-generation-ia.jpg
* feature-progress.jpg
* exercise-thumbnails/*
* video-placeholders/*

---

# 🚀 **SECTION 7 – Stack technique & architecture**

### Front

* Next.js 14
* React Server Components
* Tailwind + Shadcn/ui
* Zod pour validations
* TanStack Query pour data sync

### Back

* Supabase (DB + Auth + Storage + Edge Functions)
* Edge Functions pour :

  * appels IA
  * adaptation automatique
  * webhooks Stripe

### Paiement

* Stripe Checkout (onboarding)
* Stripe Billing Portal (gestion abonnement)

### Architecture logique

Frontend → Next.js Route Handlers → Supabase REST/Edge → Postgres
OpenAI → génération programme
Google Video AI → génération vidéo

### Arborescence App Router

```
app/
  page.tsx
  plans/page.tsx
  comment-ca-marche/page.tsx
  a-propos/page.tsx
  auth/login/page.tsx
  auth/signup/page.tsx
  dashboard/
    page.tsx
    program/[id]/page.tsx
    session/[id]/page.tsx
  admin/
    exercises/page.tsx
    programs/page.tsx
  api/
    stripe/webhook/route.ts
    ai/generate-program/route.ts
```

---

# 🔐 **SECTION 8 – Auth & Permissions**

### Auth

* Supabase Auth
* Email/password
* Google OAuth
* Apple Sign-In

### Rôles

* user : accès personnel
* admin : gestion contenu
* content_manager : peut gérer exercices/templates

### Middleware

* /dashboard/* → protégé
* /admin/* → admin only
* /api/stripe/webhook → public mais vérifié via signature

---

# 🗄️ **SECTION 9 – Base de données**

*(Basée sur ta section D validée)*

Tables :

* users
* programs
* sessions
* exercises
* session_exercises
* performance_logs
* subscriptions
* payments
* notifications
* admin_users
* ai_generation_requests

Inclut JSONB flexibles pour préférences, IA params, variantes, feedbacks.

### Script SQL d’exemple (extrait)

```sql
CREATE TABLE users (
  id uuid PRIMARY KEY,
  email text UNIQUE NOT NULL,
  hashed_password text,
  goal text,
  level text,
  equipment jsonb,
  preferences_json jsonb,
  current_subscription_id uuid,
  created_at timestamptz DEFAULT now()
);
```

(La spec finale contient toutes les tables – trop long pour l'extrait.)

---

# 💳 **SECTION 10 – Paiements & abonnements**

### Flow général

1. L’utilisateur choisit Premium ou Ultra
2. Next.js appelle une Edge Function → création Session Stripe Checkout
3. Stripe redirige vers success/cancel
4. Webhook Stripe :

   * invoice.paid → active abonnement
   * customer.subscription.updated → met à jour DB
5. FitProgram met l’abonnement à jour en local

### Pseudocode Checkout

```ts
const session = await stripe.checkout.sessions.create({
  mode: "subscription",
  line_items: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
  success_url: `${APP_URL}/success`,
  cancel_url: `${APP_URL}/cancel`
});
```

---

# 🔄 **SECTION 11 – Flows utilisateur**

### Onboarding

* Création compte
* Questionnaire objectif / niveau / matériel / contraintes
* Génération premier programme
* Activation du dashboard

### Parcours principal

* L’utilisateur ouvre la séance du jour
* Vidéo + instructions
* Log performance
* Feedback “trop dur / ok / trop facile / douleur”
* Adaptation automatique

### Dashboard

* Programme en cours
* Séance du jour
* Historique
* Statistiques
* Abonnement
* Profil

---

# 🧪 **SECTION 12 – Tests & qualité**

### Validations (Zod)

* Auth
* Programme IA
* Exercices
* Logs performances
* Paiement

### Tests unitaires

* Génération programme (logic business)
* Adaptation automatique
* Checkout Stripe
* Dashboard rendering

### Gestion erreurs

* UI friendly
* Logs structurés
* Webhooks Stripe → retries, signatures vérifiées

---

# 📋 **SECTION 13 – Checklist finale**

* [ ] Setup Next.js
* [ ] Setup Supabase (DB + Auth + Storage)
* [ ] Migrations DB complètes
* [ ] Pages marketing complètes
* [ ] Génération IA opérationnelle
* [ ] Pipeline vidéo IA opérationnel
* [ ] Dashboard utilisateur
* [ ] Paiement Stripe Checkout + Portal
* [ ] Back-office admin
* [ ] Notifications email
* [ ] SEO (metadata, sitemap, robots)
* [ ] Analytics (Plausible)
* [ ] Tests unités + flows critiques
* [ ] Variables d’environnement prêtes