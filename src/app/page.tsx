import Link from "next/link";
import { ArrowRight, Sparkles, Video, TrendingUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const features = [
  {
    icon: Sparkles,
    title: "100% personnalisé",
    description:
      "Programme adapté à ton niveau, tes objectifs et ton matériel disponible.",
  },
  {
    icon: Video,
    title: "Vidéos intégrées",
    description:
      "Chaque exercice accompagné d'une vidéo pour une exécution parfaite.",
  },
  {
    icon: TrendingUp,
    title: "Adaptation automatique",
    description:
      "Le programme évolue selon ton feedback pour une progression optimale.",
  },
  {
    icon: Zap,
    title: "Sans prise de tête",
    description:
      "Pas de jargon, une interface simple et bienveillante.",
  },
];

const steps = [
  {
    number: "1",
    title: "Réponds à quelques questions",
    description: "Objectif, niveau, matériel disponible, contraintes...",
  },
  {
    number: "2",
    title: "L'IA génère ton programme",
    description: "Un plan complet adapté à ton profil en quelques secondes.",
  },
  {
    number: "3",
    title: "Suis ta séance guidée",
    description: "Vidéos, instructions et temps de repos intégrés.",
  },
  {
    number: "4",
    title: "La progression s'adapte à toi",
    description: "Ton feedback ajuste automatiquement les séances suivantes.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container relative">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Ton programme d&apos;entraînement,{" "}
                <span className="text-primary">généré par IA</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground md:text-xl">
                Obtiens un plan sur-mesure en quelques secondes, vidéos incluses.
                L&apos;IA qui crée ton programme sportif personnalisé.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/auth/signup">
                  <Button size="lg" className="gap-2">
                    Créer mon programme
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/comment-ca-marche">
                  <Button variant="outline" size="lg">
                    Comment ça marche
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">
                Pourquoi choisir FitProgram ?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Tout ce qu&apos;il faut pour atteindre tes objectifs
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="rounded-lg border bg-card p-6 shadow-sm"
                >
                  <feature.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Comment ça marche ?</h2>
              <p className="mt-4 text-muted-foreground">
                4 étapes simples pour transformer ton entraînement
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">
                      {step.number}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block flex-1 h-0.5 bg-border" />
                    )}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">
              Prêt à transformer ton entraînement ?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Rejoins des milliers d&apos;utilisateurs qui ont déjà adopté
              FitProgram pour atteindre leurs objectifs fitness.
            </p>
            <Link href="/auth/signup">
              <Button size="lg" variant="secondary" className="gap-2">
                Essayer gratuitement
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
