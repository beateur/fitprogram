"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PLANS } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/client";

interface PlanDisplay {
  id: string;
  name: string;
  description: string;
  price: number;
  priceId?: string;
  features: string[];
  limitations?: string[];
  cta: string;
  popular: boolean;
}

export function PricingCards() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  // Show toast if redirected from checkout
  if (searchParams.get("canceled")) {
    toast.error("Le paiement a été annulé");
  }

  const handleSubscribe = async (plan: PlanDisplay) => {
    if (!plan.priceId || plan.priceId === "free") {
      router.push("/auth/signup");
      return;
    }

    setLoadingPlan(plan.id);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/login?redirect=/plans");
        return;
      }

      const response = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: plan.priceId }),
      });

      const { url, error } = await response.json();

      if (error) {
        throw new Error(error);
      }

      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la souscription");
    } finally {
      setLoadingPlan(null);
    }
  };

  const plans: PlanDisplay[] = [
    {
      id: "free",
      name: PLANS.free.name,
      description: "Pour découvrir FitProgram",
      price: 0,
      features: [
        "1 programme par mois",
        "Exercices de base",
        "Historique limité (7 jours)",
        "Accès communauté",
      ],
      limitations: [
        "Pas d'adaptation IA",
        "Pas de vidéos HD",
        "Support email uniquement",
      ],
      cta: "Commencer gratuitement",
      popular: false,
    },
    {
      id: "premium",
      name: PLANS.premium.name,
      description: "Pour progresser sérieusement",
      price: 9.99,
      priceId: PLANS.premium.priceIds.monthly,
      features: [
        "Programmes illimités",
        "Adaptation IA en temps réel",
        "Vidéos de démonstration HD",
        "Historique complet",
        "Statistiques avancées",
        "Support prioritaire",
      ],
      limitations: [],
      cta: "Choisir Premium",
      popular: true,
    },
    {
      id: "ultra",
      name: PLANS.ultra.name,
      description: "Pour les athlètes exigeants",
      price: 14.99,
      priceId: PLANS.ultra.priceIds.monthly,
      features: [
        "Tout Premium +",
        "Coach virtuel IA",
        "Plans nutrition personnalisés",
        "Analyse vidéo de la forme",
        "Sessions live avec experts",
        "Accès bêta nouvelles fonctionnalités",
        "Support VIP 24/7",
      ],
      limitations: [],
      cta: "Choisir Ultra",
      popular: false,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((plan) => (
        <Card
          key={plan.id}
          className={`relative flex flex-col ${
            plan.popular
              ? "border-primary shadow-lg scale-105"
              : "border-border"
          }`}
        >
          {plan.popular && (
            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
              Le plus populaire
            </Badge>
          )}

          <CardHeader>
            <CardTitle className="text-xl">{plan.name}</CardTitle>
            <CardDescription>{plan.description}</CardDescription>
          </CardHeader>

          <CardContent className="flex-1">
            <div className="mb-6">
              <span className="text-4xl font-bold">
                {plan.price === 0 ? "Gratuit" : `${plan.price}€`}
              </span>
              {plan.price > 0 && (
                <span className="text-muted-foreground">/mois</span>
              )}
            </div>

            <ul className="space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
              {plan.limitations?.map((limitation) => (
                <li
                  key={limitation}
                  className="flex items-start gap-2 text-muted-foreground"
                >
                  <span className="h-5 w-5 shrink-0 mt-0.5 text-center">—</span>
                  <span className="text-sm">{limitation}</span>
                </li>
              ))}
            </ul>
          </CardContent>

          <CardFooter>
            <Button
              className="w-full"
              variant={plan.popular ? "default" : "outline"}
              onClick={() => handleSubscribe(plan)}
              disabled={loadingPlan !== null}
            >
              {loadingPlan === plan.id ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Chargement...
                </>
              ) : (
                plan.cta
              )}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
