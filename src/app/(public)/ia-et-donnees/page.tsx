import { Metadata } from "next";
import { Shield, Lock, Eye, Database, Trash2 } from "lucide-react";

export const metadata: Metadata = {
  title: "IA et données",
  description:
    "Découvrez comment FitProgram utilise l'IA et protège vos données personnelles. Transparence totale sur notre technologie.",
};

const principles = [
  {
    icon: Shield,
    title: "Données protégées",
    description:
      "Vos données sont chiffrées et stockées de manière sécurisée. Nous respectons le RGPD et les normes européennes de protection des données.",
  },
  {
    icon: Lock,
    title: "Accès limité",
    description:
      "Seuls vous et notre système IA ont accès à vos données d'entraînement. Aucun partage avec des tiers sans votre consentement explicite.",
  },
  {
    icon: Eye,
    title: "Transparence totale",
    description:
      "Vous pouvez à tout moment consulter, exporter ou supprimer vos données. Nous vous expliquons clairement ce que nous collectons et pourquoi.",
  },
  {
    icon: Trash2,
    title: "Droit à l'oubli",
    description:
      "Supprimez votre compte et toutes vos données en un clic. Nous les effaçons définitivement dans les 30 jours.",
  },
];

const aiUsage = [
  {
    title: "Génération de programmes",
    description:
      "L'IA analyse vos réponses au questionnaire (objectifs, niveau, matériel, contraintes) pour créer un programme personnalisé. Ces données restent privées.",
  },
  {
    title: "Adaptation automatique",
    description:
      "Vos feedbacks après chaque séance sont analysés pour ajuster la difficulté. L'IA apprend vos préférences pour améliorer votre expérience.",
  },
  {
    title: "Amélioration du service",
    description:
      "Des données anonymisées et agrégées nous aident à améliorer nos algorithmes. Votre identité n'est jamais associée à ces analyses.",
  },
];

export default function AIDataPage() {
  return (
    <div className="py-20">
      <div className="container">
        {/* Hero */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">IA et données</h1>
          <p className="text-lg text-muted-foreground">
            Nous croyons en la transparence. Voici exactement comment
            FitProgram utilise l&apos;intelligence artificielle et protège vos
            données personnelles.
          </p>
        </div>

        {/* Principles */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-20">
          {principles.map((principle, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <principle.icon className="h-7 w-7 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold mb-2">{principle.title}</h3>
              <p className="text-sm text-muted-foreground">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        {/* How AI uses data */}
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="text-2xl font-bold text-center mb-8">
            Comment l&apos;IA utilise vos données
          </h2>
          <div className="space-y-8">
            {aiUsage.map((item, index) => (
              <div key={index} className="border-l-4 border-primary pl-6">
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Data we collect */}
        <div className="bg-muted/30 rounded-2xl p-8 md:p-12 mb-20">
          <h2 className="text-2xl font-bold text-center mb-8">
            Données collectées
          </h2>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold mb-3 text-primary">
                Données de profil
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Email et nom</li>
                <li>• Objectifs fitness</li>
                <li>• Niveau d&apos;expérience</li>
                <li>• Matériel disponible</li>
                <li>• Contraintes physiques (optionnel)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-primary">
                Données d&apos;entraînement
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Programmes générés</li>
                <li>• Séances complétées</li>
                <li>• Performances (poids, reps)</li>
                <li>• Feedbacks</li>
                <li>• Historique de progression</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Your rights */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-6">Vos droits</h2>
          <p className="text-muted-foreground mb-8">
            Conformément au RGPD, vous disposez des droits suivants sur vos
            données : accès, rectification, suppression, portabilité,
            limitation et opposition. Pour exercer ces droits, contactez-nous à{" "}
            <a
              href="mailto:privacy@fitprogram.ai"
              className="text-primary hover:underline"
            >
              privacy@fitprogram.ai
            </a>
            .
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/confidentialite"
              className="text-sm text-primary hover:underline"
            >
              Politique de confidentialité complète
            </a>
            <span className="text-muted-foreground">•</span>
            <a href="/cgu" className="text-sm text-primary hover:underline">
              Conditions d&apos;utilisation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
