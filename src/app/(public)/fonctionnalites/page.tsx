import { Metadata } from "next";
import {
  Sparkles,
  Video,
  TrendingUp,
  Dumbbell,
  BarChart3,
  RefreshCw,
  Clock,
  Shield,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Fonctionnalités",
  description:
    "Découvrez toutes les fonctionnalités de FitProgram : génération IA, vidéos, adaptation automatique et bien plus.",
};

const features = [
  {
    icon: Sparkles,
    title: "Génération IA",
    description:
      "Notre intelligence artificielle analyse votre profil pour créer un programme 100% personnalisé en quelques secondes.",
    details: [
      "Analyse de 20+ paramètres",
      "Programmes sur-mesure",
      "Génération instantanée",
    ],
  },
  {
    icon: Video,
    title: "Vidéos intégrées",
    description:
      "Chaque exercice est accompagné d'une vidéo de démonstration professionnelle pour une exécution parfaite.",
    details: [
      "200+ vidéos HD",
      "Angles multiples",
      "Instructions audio",
    ],
  },
  {
    icon: TrendingUp,
    title: "Adaptation automatique",
    description:
      "L'IA analyse vos retours et ajuste automatiquement la difficulté pour une progression optimale.",
    details: [
      "Feedback après chaque séance",
      "Ajustement des charges",
      "Variations intelligentes",
    ],
  },
  {
    icon: Dumbbell,
    title: "Catalogue d'exercices",
    description:
      "Accédez à une bibliothèque de plus de 200 exercices couvrant tous les groupes musculaires.",
    details: [
      "Tous niveaux",
      "Avec ou sans matériel",
      "Filtres avancés",
    ],
  },
  {
    icon: BarChart3,
    title: "Statistiques détaillées",
    description:
      "Suivez votre progression avec des graphiques et métriques claires sur vos performances.",
    details: [
      "Historique complet",
      "Graphiques de progression",
      "Records personnels",
    ],
  },
  {
    icon: RefreshCw,
    title: "Variantes anti-stagnation",
    description:
      "L'IA propose des variations d'exercices pour éviter les plateaux et maintenir la motivation.",
    details: [
      "Exercices alternatifs",
      "Nouvelles techniques",
      "Défis périodiques",
    ],
  },
  {
    icon: Clock,
    title: "Flexibilité horaire",
    description:
      "Séances adaptées à votre temps disponible, de 20 minutes à plus d'une heure.",
    details: [
      "Séances express",
      "Sessions complètes",
      "Adaptation en temps réel",
    ],
  },
  {
    icon: Shield,
    title: "Sécurité & contraintes",
    description:
      "Prise en compte de vos blessures et limitations pour des exercices adaptés et sécuritaires.",
    details: [
      "Exercices de substitution",
      "Alertes de précaution",
      "Recommandations santé",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="py-20">
      <div className="container">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">
            Des fonctionnalités pensées pour vous
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            FitProgram combine intelligence artificielle et expertise sportive
            pour vous offrir une expérience d&apos;entraînement unique.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-lg border bg-card p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {feature.description}
              </p>
              <ul className="space-y-1">
                {feature.details.map((detail, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <div className="h-1 w-1 rounded-full bg-primary" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-center mb-8">
            Pourquoi FitProgram plutôt qu&apos;un autre ?
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-4 gap-4 text-center mb-4">
              <div />
              <div className="font-semibold">FitProgram</div>
              <div className="text-muted-foreground">Apps classiques</div>
              <div className="text-muted-foreground">Coach personnel</div>
            </div>
            {[
              ["Personnalisation IA", "✓", "✗", "✓"],
              ["Prix accessible", "✓", "✓", "✗"],
              ["Disponibilité 24/7", "✓", "✓", "✗"],
              ["Adaptation automatique", "✓", "✗", "~"],
              ["Vidéos intégrées", "✓", "~", "✗"],
            ].map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-4 gap-4 text-center py-3 border-b"
              >
                <div className="text-left text-sm">{row[0]}</div>
                <div className="text-primary font-medium">{row[1]}</div>
                <div className="text-muted-foreground">{row[2]}</div>
                <div className="text-muted-foreground">{row[3]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
