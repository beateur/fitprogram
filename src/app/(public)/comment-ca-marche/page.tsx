import { Metadata } from "next";
import Image from "next/image";
import { MessageSquare, Sparkles, TrendingUp, PlayCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Comment ça marche",
  description:
    "Découvrez comment FitProgram crée votre programme sportif personnalisé grâce à l'IA en seulement quelques étapes simples.",
};

const steps = [
  {
    icon: MessageSquare,
    title: "1. Répondez à quelques questions",
    description:
      "Parlez-nous de vos objectifs (perte de poids, musculation, remise en forme...), de votre niveau actuel, du matériel dont vous disposez et de vos éventuelles contraintes physiques.",
    details: [
      "Objectif principal",
      "Niveau d'expérience",
      "Matériel disponible",
      "Temps disponible par séance",
      "Contraintes ou blessures",
    ],
  },
  {
    icon: Sparkles,
    title: "2. L'IA génère votre programme",
    description:
      "Notre intelligence artificielle analyse vos réponses et crée un programme d'entraînement sur-mesure, adapté à votre profil unique. En quelques secondes, vous avez un plan complet sur plusieurs semaines.",
    details: [
      "Programme personnalisé",
      "Séances structurées",
      "Exercices adaptés",
      "Progression planifiée",
    ],
  },
  {
    icon: PlayCircle,
    title: "3. Suivez vos séances guidées",
    description:
      "Chaque exercice est accompagné d'une vidéo de démonstration, d'instructions claires et de temps de repos prédéfinis. Vous n'avez qu'à suivre le guide !",
    details: [
      "Vidéos de démonstration",
      "Instructions détaillées",
      "Timer intégré",
      "Log de performance",
    ],
  },
  {
    icon: TrendingUp,
    title: "4. Progressez automatiquement",
    description:
      "Après chaque séance, donnez votre feedback. L'IA ajuste automatiquement la difficulté des séances suivantes pour garantir une progression continue et éviter la stagnation.",
    details: [
      "Feedback simple (trop facile/ok/trop dur)",
      "Ajustement automatique des charges",
      "Variations d'exercices",
      "Suivi de progression",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <div className="py-20">
      <div className="container">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Comment ça marche ?</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            FitProgram utilise l&apos;intelligence artificielle pour créer des
            programmes d&apos;entraînement vraiment personnalisés. Découvrez le
            processus en 4 étapes simples.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-20 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-8 items-center`}
            >
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold">{step.title}</h2>
                </div>
                <p className="text-muted-foreground">{step.description}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {step.details.map((detail, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 w-full">
                <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground">
                    Illustration étape {index + 1}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Prêt à commencer ?</h2>
          <p className="text-muted-foreground mb-6">
            Créez votre programme personnalisé en moins de 2 minutes.
          </p>
          <a
            href="/auth/signup"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Créer mon programme gratuitement
          </a>
        </div>
      </div>
    </div>
  );
}
