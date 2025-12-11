import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Conseils fitness, guides d'entraînement et actualités FitProgram. Tout pour atteindre vos objectifs sportifs.",
};

// TODO: Implement blog with CMS or database
const blogPosts = [
  {
    slug: "debuter-musculation-maison",
    title: "Comment débuter la musculation à la maison",
    excerpt:
      "Découvrez les bases pour commencer la musculation chez vous, même sans matériel. Guide complet pour débutants.",
    date: "2024-01-15",
    category: "Débutants",
    readTime: "5 min",
  },
  {
    slug: "importance-repos-recuperation",
    title: "L'importance du repos et de la récupération",
    excerpt:
      "Pourquoi le repos est aussi important que l'entraînement pour progresser. Conseils pour optimiser votre récupération.",
    date: "2024-01-10",
    category: "Conseils",
    readTime: "4 min",
  },
  {
    slug: "comment-ia-personalise-entrainement",
    title: "Comment l'IA personnalise votre entraînement",
    excerpt:
      "Plongée dans les coulisses de FitProgram : comment notre IA crée des programmes vraiment adaptés à vous.",
    date: "2024-01-05",
    category: "Technologie",
    readTime: "6 min",
  },
];

export default function BlogPage() {
  return (
    <div className="py-20">
      <div className="container">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Blog FitProgram</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conseils, guides et actualités pour vous accompagner dans votre
            parcours fitness.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-lg border bg-card overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-video bg-muted" />
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span>{post.readTime} de lecture</span>
                </div>
                <h2 className="font-semibold mb-2 line-clamp-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* TODO: Add pagination */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Plus d&apos;articles à venir...
          </p>
        </div>
      </div>
    </div>
  );
}
