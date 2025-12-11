import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Programme pour débutants",
  description:
    "FitProgram est parfait pour les débutants. Découvrez comment notre IA adapte les programmes à votre niveau.",
};

const benefits = [
  "Exercices adaptés à votre niveau",
  "Instructions claires et vidéos détaillées",
  "Progression douce et progressive",
  "Pas de jargon technique",
  "Prise en compte de vos limitations",
  "Encouragement et bienveillance",
];

const faq = [
  {
    question: "Je n'ai jamais fait de sport, FitProgram est-il fait pour moi ?",
    answer:
      "Absolument ! FitProgram a été conçu pour accompagner les débutants. Notre IA crée des programmes adaptés à votre niveau, avec des exercices simples et des progressions douces.",
  },
  {
    question: "Ai-je besoin de matériel ?",
    answer:
      "Non, vous pouvez commencer sans aucun matériel. De nombreux exercices utilisent uniquement le poids du corps. Si vous avez du matériel, l'IA l'intégrera à votre programme.",
  },
  {
    question: "J'ai peur de me blesser, comment FitProgram gère-t-il cela ?",
    answer:
      "Votre sécurité est notre priorité. Lors de la création du programme, vous indiquez vos éventuelles contraintes physiques. L'IA sélectionne uniquement des exercices adaptés et propose des alternatives si besoin.",
  },
  {
    question: "Combien de temps durent les séances ?",
    answer:
      "Vous choisissez ! De 20 minutes pour une séance express à 60+ minutes pour une session complète. L'IA s'adapte à votre temps disponible.",
  },
];

export default function BeginnersPage() {
  return (
    <div className="py-20">
      <div className="container">
        {/* Hero */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-primary font-medium">Pour les débutants</span>
          <h1 className="text-4xl font-bold mt-2 mb-4">
            Commencez le sport en toute confiance
          </h1>
          <p className="text-lg text-muted-foreground">
            Pas besoin d&apos;être sportif pour commencer. FitProgram vous
            accompagne pas à pas, à votre rythme, sans jugement.
          </p>
        </div>

        {/* Benefits */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* How it works for beginners */}
        <div className="bg-muted/30 rounded-2xl p-8 md:p-12 mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            Comment ça marche pour les débutants ?
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold mb-2">Dites-nous tout</h3>
              <p className="text-sm text-muted-foreground">
                Niveau débutant, objectifs, temps disponible, matériel... On
                s&apos;adapte à vous.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold mb-2">Programme sur-mesure</h3>
              <p className="text-sm text-muted-foreground">
                L&apos;IA crée un programme doux, progressif, avec des exercices
                accessibles.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold mb-2">Progressez doucement</h3>
              <p className="text-sm text-muted-foreground">
                Votre feedback ajuste la difficulté. Jamais trop dur, toujours
                motivant.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            Questions fréquentes des débutants
          </h2>
          <div className="space-y-6">
            {faq.map((item, index) => (
              <div key={index}>
                <h3 className="font-semibold mb-2">{item.question}</h3>
                <p className="text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">
            Prêt à faire le premier pas ?
          </h2>
          <p className="text-muted-foreground mb-6">
            Créez votre premier programme en moins de 2 minutes. C&apos;est
            gratuit.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="gap-2">
              Commencer maintenant
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
