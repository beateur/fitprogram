import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et protection des données de FitProgram.",
};

export default function ConfidentialitePage() {
  return (
    <div className="py-20">
      <div className="container max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Politique de confidentialité</h1>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            Chez FitProgram, nous prenons la protection de vos données
            personnelles très au sérieux. Cette politique explique comment nous
            collectons, utilisons et protégeons vos informations.
          </p>

          <section className="mb-8">
            <h2>1. Responsable du traitement</h2>
            <p>
              Le responsable du traitement des données est FitProgram, dont le
              siège social est situé à [adresse].
            </p>
          </section>

          <section className="mb-8">
            <h2>2. Données collectées</h2>
            <p>Nous collectons les données suivantes :</p>
            <ul>
              <li>
                <strong>Données d&apos;identification :</strong> nom, prénom,
                adresse email
              </li>
              <li>
                <strong>Données de santé :</strong> taille, poids, niveau de
                forme physique, contraintes physiques (fournies volontairement)
              </li>
              <li>
                <strong>Données d&apos;utilisation :</strong> programmes
                générés, séances effectuées, performances
              </li>
              <li>
                <strong>Données de paiement :</strong> traitées par Stripe, nous
                n&apos;avons pas accès à vos données bancaires complètes
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>3. Finalités du traitement</h2>
            <p>Vos données sont utilisées pour :</p>
            <ul>
              <li>Fournir et personnaliser le service FitProgram</li>
              <li>Générer des programmes d&apos;entraînement adaptés</li>
              <li>Améliorer continuellement notre algorithme IA</li>
              <li>Gérer votre compte et votre abonnement</li>
              <li>
                Vous envoyer des communications relatives au service (avec votre
                consentement pour les emails marketing)
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>4. Base légale</h2>
            <p>Le traitement de vos données repose sur :</p>
            <ul>
              <li>
                L&apos;exécution du contrat pour la fourniture du service
              </li>
              <li>
                Votre consentement explicite pour les données de santé et les
                communications marketing
              </li>
              <li>Notre intérêt légitime pour l&apos;amélioration du service</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>5. Destinataires des données</h2>
            <p>Vos données peuvent être partagées avec :</p>
            <ul>
              <li>
                Supabase (hébergement et base de données) - serveurs en Europe
              </li>
              <li>Stripe (paiements) - certifié PCI-DSS</li>
              <li>
                OpenAI (génération de programmes) - données anonymisées
                uniquement
              </li>
              <li>Vercel (hébergement du site)</li>
            </ul>
            <p>
              Nous ne vendons jamais vos données à des tiers à des fins
              marketing.
            </p>
          </section>

          <section className="mb-8">
            <h2>6. Durée de conservation</h2>
            <ul>
              <li>
                Données de compte : conservées pendant la durée de votre
                inscription + 3 ans après suppression
              </li>
              <li>
                Données d&apos;entraînement : conservées pendant la durée de
                votre inscription
              </li>
              <li>
                Données de facturation : conservées 10 ans (obligations légales)
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>7. Vos droits</h2>
            <p>
              Conformément au RGPD, vous disposez des droits suivants :
            </p>
            <ul>
              <li>Droit d&apos;accès à vos données</li>
              <li>Droit de rectification</li>
              <li>Droit à l&apos;effacement (&quot;droit à l&apos;oubli&quot;)</li>
              <li>Droit à la portabilité</li>
              <li>Droit d&apos;opposition</li>
              <li>Droit de retrait du consentement</li>
            </ul>
            <p>
              Pour exercer ces droits, contactez-nous à{" "}
              <a href="mailto:privacy@fitprogram.ai">privacy@fitprogram.ai</a>
            </p>
          </section>

          <section className="mb-8">
            <h2>8. Sécurité</h2>
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles
              appropriées pour protéger vos données :
            </p>
            <ul>
              <li>Chiffrement des données en transit (HTTPS) et au repos</li>
              <li>Authentification sécurisée avec Supabase Auth</li>
              <li>Accès restreint aux données personnelles</li>
              <li>Audits de sécurité réguliers</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>9. Cookies</h2>
            <p>
              Nous utilisons des cookies essentiels au fonctionnement du service
              et des cookies analytics (Plausible, respectueux de la vie
              privée). Vous pouvez gérer vos préférences via notre bandeau
              cookies.
            </p>
          </section>

          <section className="mb-8">
            <h2>10. Contact</h2>
            <p>
              Pour toute question relative à vos données personnelles :
            </p>
            <ul>
              <li>
                Email :{" "}
                <a href="mailto:privacy@fitprogram.ai">privacy@fitprogram.ai</a>
              </li>
              <li>
                Délégué à la Protection des Données : dpo@fitprogram.ai
              </li>
            </ul>
            <p>
              Vous pouvez également introduire une réclamation auprès de la CNIL
              (www.cnil.fr).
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
