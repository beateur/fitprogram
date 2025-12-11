import { Metadata } from "next";
import { Suspense } from "react";
import { PricingCards } from "@/components/pricing-cards";

export const metadata: Metadata = {
  title: "Tarifs",
  description:
    "Découvrez nos plans d'abonnement FitProgram. Gratuit, Premium ou Ultra - choisissez le plan adapté à vos objectifs fitness.",
};

export default function PlansPage() {
  return (
    <div className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Un plan pour chaque objectif
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Commencez gratuitement et passez à un plan supérieur quand vous êtes
            prêt. Pas d&apos;engagement, annulable à tout moment.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Suspense fallback={<div>Chargement...</div>}>
            <PricingCards />
          </Suspense>
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Questions fréquentes
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">
                Puis-je changer de plan à tout moment ?
              </h3>
              <p className="text-muted-foreground">
                Oui, vous pouvez upgrader ou downgrader votre plan à tout
                moment. Le changement sera effectif immédiatement et le montant
                sera calculé au prorata.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">
                Comment fonctionne l&apos;essai gratuit ?
              </h3>
              <p className="text-muted-foreground">
                Le plan gratuit est disponible indéfiniment avec des
                fonctionnalités limitées. Pas besoin de carte bancaire pour
                commencer.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">
                Mes données sont-elles sécurisées ?
              </h3>
              <p className="text-muted-foreground">
                Absolument. Toutes vos données sont chiffrées et stockées de
                manière sécurisée. Nous sommes conformes au RGPD et ne vendons
                jamais vos données.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">
                Puis-je annuler mon abonnement ?
              </h3>
              <p className="text-muted-foreground">
                Oui, vous pouvez annuler à tout moment depuis votre espace
                personnel. Votre accès reste actif jusqu&apos;à la fin de la
                période payée.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
