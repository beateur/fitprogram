import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente",
  description: "Conditions générales de vente de FitProgram.",
};

export default function CGVPage() {
  return (
    <div className="py-20">
      <div className="container max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">
          Conditions Générales de Vente
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2>1. Objet</h2>
            <p>
              Les présentes Conditions Générales de Vente (CGV) régissent les
              ventes d&apos;abonnements au service FitProgram.
            </p>
          </section>

          <section className="mb-8">
            <h2>2. Prix et paiement</h2>
            <p>
              Les prix des abonnements sont indiqués en euros TTC. Le paiement
              s&apos;effectue par carte bancaire via notre prestataire de
              paiement sécurisé Stripe.
            </p>
            <ul>
              <li>Plan Gratuit : 0€/mois</li>
              <li>Plan Premium : 9,99€/mois</li>
              <li>Plan Ultra : 14,99€/mois</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>3. Abonnement et renouvellement</h2>
            <p>
              Les abonnements sont conclus pour une durée d&apos;un mois et se
              renouvellent automatiquement à chaque échéance, sauf résiliation
              par l&apos;utilisateur.
            </p>
          </section>

          <section className="mb-8">
            <h2>4. Droit de rétractation</h2>
            <p>
              Conformément à l&apos;article L221-28 du Code de la consommation,
              le droit de rétractation ne peut être exercé pour les contrats de
              fourniture de contenu numérique non fourni sur un support matériel
              dont l&apos;exécution a commencé avec l&apos;accord préalable et
              exprès du consommateur.
            </p>
            <p>
              En souscrivant un abonnement, vous acceptez que le service soit
              fourni immédiatement et renoncez expressément à votre droit de
              rétractation.
            </p>
          </section>

          <section className="mb-8">
            <h2>5. Résiliation</h2>
            <p>
              L&apos;utilisateur peut résilier son abonnement à tout moment
              depuis son espace personnel. La résiliation prend effet à la fin
              de la période de facturation en cours.
            </p>
            <p>
              Aucun remboursement ne sera effectué pour la période en cours.
            </p>
          </section>

          <section className="mb-8">
            <h2>6. Modification des tarifs</h2>
            <p>
              FitProgram se réserve le droit de modifier ses tarifs.
              L&apos;utilisateur sera informé de toute modification au moins 30
              jours avant son entrée en vigueur.
            </p>
          </section>

          <section className="mb-8">
            <h2>7. Service client</h2>
            <p>
              Pour toute question relative à votre abonnement, contactez-nous à{" "}
              <a href="mailto:support@fitprogram.ai">support@fitprogram.ai</a>
            </p>
          </section>

          <section className="mb-8">
            <h2>8. Données personnelles</h2>
            <p>
              Les données de paiement sont traitées de manière sécurisée par
              Stripe. Pour plus d&apos;informations, consultez notre{" "}
              <Link
                href="/confidentialite"
                className="text-primary hover:underline"
              >
                Politique de confidentialité
              </Link>
              .
            </p>
          </section>

          <section className="mb-8">
            <h2>9. Litiges</h2>
            <p>
              En cas de litige, une solution amiable sera recherchée avant toute
              action judiciaire. Le médiateur de la consommation compétent peut
              être saisi.
            </p>
          </section>

          <p className="text-sm text-muted-foreground mt-12">
            Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")}
          </p>
        </div>
      </div>
    </div>
  );
}
