import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation",
  description: "Conditions générales d'utilisation de FitProgram.",
};

export default function CGUPage() {
  return (
    <div className="py-20">
      <div className="container max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">
          Conditions Générales d&apos;Utilisation
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2>1. Objet</h2>
            <p>
              Les présentes Conditions Générales d&apos;Utilisation (CGU) ont
              pour objet de définir les modalités d&apos;accès et
              d&apos;utilisation du service FitProgram.
            </p>
          </section>

          <section className="mb-8">
            <h2>2. Acceptation des CGU</h2>
            <p>
              L&apos;utilisation du service implique l&apos;acceptation pleine
              et entière des présentes CGU. Si vous n&apos;acceptez pas ces
              conditions, vous ne devez pas utiliser le service.
            </p>
          </section>

          <section className="mb-8">
            <h2>3. Description du service</h2>
            <p>FitProgram propose :</p>
            <ul>
              <li>
                La génération de programmes d&apos;entraînement personnalisés
                par IA
              </li>
              <li>Le suivi des séances d&apos;entraînement</li>
              <li>L&apos;adaptation automatique des exercices</li>
              <li>L&apos;accès à une bibliothèque d&apos;exercices</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>4. Inscription et compte utilisateur</h2>
            <p>
              Pour accéder au service, l&apos;utilisateur doit créer un compte
              en fournissant des informations exactes et complètes.
              L&apos;utilisateur est responsable de la confidentialité de ses
              identifiants.
            </p>
          </section>

          <section className="mb-8">
            <h2>5. Utilisation du service</h2>
            <p>L&apos;utilisateur s&apos;engage à :</p>
            <ul>
              <li>Utiliser le service de manière conforme à sa destination</li>
              <li>Ne pas tenter de contourner les limitations techniques</li>
              <li>
                Consulter un professionnel de santé avant de commencer un
                programme d&apos;entraînement
              </li>
              <li>Ne pas utiliser le service à des fins illégales</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>6. Avertissement santé</h2>
            <p>
              FitProgram fournit des programmes d&apos;entraînement à titre
              informatif uniquement. Les programmes ne remplacent pas
              l&apos;avis d&apos;un professionnel de santé ou d&apos;un coach
              sportif qualifié.
            </p>
            <p>
              L&apos;utilisateur reconnaît que l&apos;exercice physique comporte
              des risques et s&apos;engage à pratiquer de manière responsable.
            </p>
          </section>

          <section className="mb-8">
            <h2>7. Propriété intellectuelle</h2>
            <p>
              Tous les contenus du service (textes, images, logiciels, etc.)
              sont protégés par le droit d&apos;auteur et restent la propriété
              exclusive de FitProgram.
            </p>
          </section>

          <section className="mb-8">
            <h2>8. Limitation de responsabilité</h2>
            <p>
              FitProgram ne saurait être tenu responsable des dommages directs
              ou indirects résultant de l&apos;utilisation du service, notamment
              en cas de blessure survenue lors d&apos;un entraînement.
            </p>
          </section>

          <section className="mb-8">
            <h2>9. Modification des CGU</h2>
            <p>
              FitProgram se réserve le droit de modifier les présentes CGU à
              tout moment. Les utilisateurs seront informés de toute
              modification significative.
            </p>
          </section>

          <section className="mb-8">
            <h2>10. Droit applicable</h2>
            <p>
              Les présentes CGU sont soumises au droit français. Tout litige
              sera de la compétence exclusive des tribunaux français.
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
