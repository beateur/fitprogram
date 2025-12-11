import { Metadata } from "next";
import { Users, Target, Heart, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez l'histoire de FitProgram, notre mission et notre engagement à rendre le coaching sportif accessible à tous.",
};

const values = [
  {
    icon: Target,
    title: "Accessibilité",
    description:
      "Le coaching sportif de qualité ne devrait pas être réservé à une élite. Notre mission est de le rendre accessible à tous.",
  },
  {
    icon: Heart,
    title: "Bienveillance",
    description:
      "Pas de culpabilisation, pas de pression. On vous accompagne à votre rythme, avec encouragement et positivité.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description:
      "L'IA au service de votre santé. On utilise les dernières technologies pour créer des programmes vraiment personnalisés.",
  },
  {
    icon: Users,
    title: "Communauté",
    description:
      "Vous n'êtes pas seul. Rejoignez une communauté de passionnés qui partagent vos objectifs.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="container">
        {/* Hero */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Notre mission</h1>
          <p className="text-xl text-muted-foreground">
            Démocratiser le coaching sportif personnalisé grâce à
            l&apos;intelligence artificielle.
          </p>
        </div>

        {/* Story */}
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="text-2xl font-bold mb-6">L&apos;histoire de FitProgram</h2>
          <div className="prose prose-neutral dark:prose-invert">
            <p>
              FitProgram est né d&apos;un constat simple : trop de personnes
              abandonnent le sport faute de structure, de motivation ou de
              conseils adaptés. Les salles de sport intimident, les coachs
              personnels coûtent cher, et les programmes génériques ne
              correspondent à personne.
            </p>
            <p>
              Notre équipe de passionnés de fitness et d&apos;experts en
              intelligence artificielle a décidé de créer une solution
              différente. Un coach digital accessible, bienveillant et vraiment
              personnalisé.
            </p>
            <p>
              Aujourd&apos;hui, FitProgram accompagne des milliers de personnes
              dans leur parcours fitness, qu&apos;ils soient débutants cherchant
              à se remettre en forme ou sportifs confirmés voulant structurer
              leur entraînement.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-center mb-12">Nos valeurs</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team placeholder */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-6">L&apos;équipe</h2>
          <p className="text-muted-foreground mb-8">
            Une équipe passionnée de sport et de technologie.
          </p>
          <div className="grid gap-8 md:grid-cols-3 max-w-3xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-4" />
                <h3 className="font-semibold">Membre de l&apos;équipe</h3>
                <p className="text-sm text-muted-foreground">Rôle</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
