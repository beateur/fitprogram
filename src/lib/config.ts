// Site configuration
export const siteConfig = {
  name: "FitProgram",
  description: "L'IA qui crée ton programme sportif sur mesure en quelques secondes.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://fitprogram.ai",
  ogImage: "/og-image.jpg",
  links: {
    instagram: "https://instagram.com/fitprogram",
    tiktok: "https://tiktok.com/@fitprogram",
    youtube: "https://youtube.com/@fitprogram",
    twitter: "https://twitter.com/fitprogram",
  },
  email: "support@fitprogram.ai",
  creator: "FitProgram",
};

// Navigation links
export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/comment-ca-marche", label: "Comment ça marche" },
  { href: "/fonctionnalites", label: "Fonctionnalités" },
  { href: "/plans", label: "Tarifs" },
  { href: "/blog", label: "Blog" },
];

export const footerLinks = {
  product: [
    { href: "/fonctionnalites", label: "Fonctionnalités" },
    { href: "/plans", label: "Tarifs" },
    { href: "/comment-ca-marche", label: "Comment ça marche" },
    { href: "/debutants", label: "Pour débutants" },
  ],
  resources: [
    { href: "/blog", label: "Blog" },
    { href: "/ia-et-donnees", label: "IA et données" },
    { href: "/a-propos", label: "À propos" },
  ],
  legal: [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/cgu", label: "CGU" },
    { href: "/cgv", label: "CGV" },
    { href: "/confidentialite", label: "Politique de confidentialité" },
  ],
};

// Dashboard navigation
export const dashboardNavLinks = [
  {
    href: "/dashboard",
    label: "Tableau de bord",
    icon: "LayoutDashboard",
  },
  {
    href: "/dashboard/programs",
    label: "Mes programmes",
    icon: "Dumbbell",
  },
  {
    href: "/dashboard/history",
    label: "Historique",
    icon: "History",
  },
  {
    href: "/dashboard/profile",
    label: "Mon profil",
    icon: "User",
  },
];

// Goals options
export const goalOptions = [
  { value: "weight_loss", label: "Perte de poids", icon: "Scale" },
  { value: "muscle_gain", label: "Prise de muscle", icon: "Dumbbell" },
  { value: "fitness", label: "Remise en forme", icon: "Heart" },
  { value: "strength", label: "Force", icon: "Zap" },
  { value: "flexibility", label: "Souplesse", icon: "Sparkles" },
];

// Level options
export const levelOptions = [
  { value: "beginner", label: "Débutant", description: "Je débute ou reprends après une longue pause" },
  { value: "intermediate", label: "Intermédiaire", description: "Je m'entraîne régulièrement depuis quelques mois" },
  { value: "advanced", label: "Avancé", description: "Je m'entraîne depuis plusieurs années" },
];

// Equipment options
export const equipmentOptions: { value: string; label: string; icon: string }[] = [
  { value: "none", label: "Aucun (poids du corps)", icon: "User" },
  { value: "dumbbells", label: "Haltères", icon: "Dumbbell" },
  { value: "barbell", label: "Barre et disques", icon: "Minus" },
  { value: "resistance_bands", label: "Élastiques", icon: "CircleDashed" },
  { value: "pull_up_bar", label: "Barre de traction", icon: "ArrowUp" },
  { value: "bench", label: "Banc", icon: "Square" },
  { value: "kettlebell", label: "Kettlebell", icon: "Circle" },
  { value: "gym_full", label: "Salle de sport complète", icon: "Building" },
];

// Muscle groups
export const muscleGroups = [
  "chest",
  "back",
  "shoulders",
  "biceps",
  "triceps",
  "forearms",
  "core",
  "quadriceps",
  "hamstrings",
  "glutes",
  "calves",
  "full_body",
];

export const muscleGroupLabels: Record<string, string> = {
  chest: "Pectoraux",
  back: "Dos",
  shoulders: "Épaules",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Avant-bras",
  core: "Abdominaux",
  quadriceps: "Quadriceps",
  hamstrings: "Ischio-jambiers",
  glutes: "Fessiers",
  calves: "Mollets",
  full_body: "Full body",
};
