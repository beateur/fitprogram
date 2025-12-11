import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales de FitProgram.",
};

export default function MentionsLegalesPage() {
  return (
    <div className="py-20">
      <div className="container max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Mentions légales</h1>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2>Éditeur du site</h2>
            <p>
              Le site FitProgram est édité par [Nom de la société], [forme
              juridique] au capital de [montant] euros, immatriculée au
              Registre du Commerce et des Sociétés de [ville] sous le numéro
              [numéro RCS].
            </p>
            <ul>
              <li>Siège social : [adresse]</li>
              <li>Numéro de TVA intracommunautaire : [numéro]</li>
              <li>Directeur de la publication : [nom]</li>
              <li>
                Contact :{" "}
                <a href="mailto:contact@fitprogram.ai">contact@fitprogram.ai</a>
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>Hébergement</h2>
            <p>Le site est hébergé par :</p>
            <ul>
              <li>Vercel Inc.</li>
              <li>340 S Lemon Ave #4133</li>
              <li>Walnut, CA 91789, USA</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus présents sur le site FitProgram
              (textes, images, graphismes, logo, icônes, sons, logiciels, etc.)
              sont protégés par le droit d&apos;auteur et le droit des marques.
            </p>
            <p>
              Toute reproduction, représentation, modification, publication,
              adaptation de tout ou partie des éléments du site, quel que soit
              le moyen ou le procédé utilisé, est interdite, sauf autorisation
              écrite préalable.
            </p>
          </section>

          <section className="mb-8">
            <h2>Données personnelles</h2>
            <p>
              Pour plus d&apos;informations sur le traitement de vos données
              personnelles, veuillez consulter notre{" "}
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
            <h2>Cookies</h2>
            <p>
              Le site FitProgram utilise des cookies pour améliorer
              l&apos;expérience utilisateur. En poursuivant votre navigation,
              vous acceptez l&apos;utilisation de cookies conformément à notre
              politique de cookies.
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
