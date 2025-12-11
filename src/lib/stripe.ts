import Stripe from "stripe";

// Lazy initialization to avoid build-time errors
let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error("STRIPE_SECRET_KEY is not set");
    }
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY.trim(), {
      apiVersion: "2025-11-17.clover",
      typescript: true,
    });
  }
  return _stripe;
}

// For backward compatibility - use getStripe() for runtime access
export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY.trim(), {
      apiVersion: "2025-11-17.clover",
      typescript: true,
    })
  : (null as unknown as Stripe);

export const PLANS = {
  free: {
    name: "Gratuit",
    code: "FREE",
    monthlyPriceCents: 0,
    yearlyPriceCents: 0,
    features: [
      "1 programme par mois",
      "3 modifications maximum",
      "Bibliothèque limitée (20-30 exercices)",
      "Séance guidée simple",
      "Historique 30 jours",
    ],
    limits: {
      programsPerMonth: 1,
      modificationsPerProgram: 3,
      exerciseLibrary: "limited",
      historyDays: 30,
      autoAdaptation: false,
    },
  },
  premium: {
    name: "Premium",
    code: "PREMIUM",
    monthlyPriceCents: 999,
    yearlyPriceCents: 7999,
    priceIds: {
      monthly: process.env.STRIPE_PRICE_PREMIUM_MONTHLY,
      yearly: process.env.STRIPE_PRICE_PREMIUM_YEARLY,
    },
    features: [
      "Programmes IA illimités",
      "Adaptation automatique semaine après semaine",
      "Catalogue complet (200+ exercices)",
      "Personnalisation avancée",
      "Statistiques détaillées",
      "Modifications illimitées",
      "Mises à jour IA continues",
    ],
    limits: {
      programsPerMonth: "unlimited",
      modificationsPerProgram: "unlimited",
      exerciseLibrary: "full",
      historyDays: "unlimited",
      autoAdaptation: true,
    },
  },
  ultra: {
    name: "Ultra",
    code: "ULTRA",
    monthlyPriceCents: 1499,
    yearlyPriceCents: 11900,
    priceIds: {
      monthly: process.env.STRIPE_PRICE_ULTRA_MONTHLY,
      yearly: process.env.STRIPE_PRICE_ULTRA_YEARLY,
    },
    features: [
      "Tout le Premium",
      "IA avancée (variations intelligentes)",
      "Recommandations nutrition basiques",
      "Variantes automatiques pour éviter stagnation",
      "Programmes spécialisés",
      "Export PDF",
      "Défis thématiques",
    ],
    limits: {
      programsPerMonth: "unlimited",
      modificationsPerProgram: "unlimited",
      exerciseLibrary: "full",
      historyDays: "unlimited",
      autoAdaptation: true,
      advancedAI: true,
      nutritionTips: true,
      pdfExport: true,
      challenges: true,
    },
  },
} as const;

export type PlanType = keyof typeof PLANS;

export async function createCheckoutSession({
  customerId,
  priceId,
  successUrl,
  cancelUrl,
}: {
  customerId: string;
  priceId: string;
  successUrl: string;
  cancelUrl: string;
}) {
  return stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: priceId.trim(),
        quantity: 1,
      },
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    allow_promotion_codes: true,
  });
}

export async function createBillingPortalSession({
  customerId,
  returnUrl,
}: {
  customerId: string;
  returnUrl: string;
}) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}

export async function createOrRetrieveCustomer({
  email,
  userId,
  name,
}: {
  email: string;
  userId: string;
  name?: string;
}) {
  // Check if customer exists
  const existingCustomers = await stripe.customers.list({
    email,
    limit: 1,
  });

  if (existingCustomers.data.length > 0) {
    return existingCustomers.data[0];
  }

  // Create new customer
  return stripe.customers.create({
    email,
    name,
    metadata: {
      supabase_user_id: userId,
    },
  });
}

export function getPlanFromPriceId(priceId: string): PlanType | null {
  for (const [planKey, plan] of Object.entries(PLANS)) {
    if (
      "priceIds" in plan &&
      (plan.priceIds?.monthly === priceId || plan.priceIds?.yearly === priceId)
    ) {
      return planKey as PlanType;
    }
  }
  return null;
}
