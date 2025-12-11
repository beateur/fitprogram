import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { getStripe, getPlanFromPriceId } from "@/lib/stripe";

// Lazy initialization for Supabase admin client
function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export async function POST(request: NextRequest) {
  const stripe = getStripe();
  const supabase = getSupabaseAdmin();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(supabase, session);
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpsert(supabase, subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionDeleted(supabase, subscription);
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        await handleInvoicePaid(supabase, invoice);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        await handleInvoicePaymentFailed(supabase, invoice);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook handler error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}

async function handleCheckoutCompleted(
  supabase: SupabaseClient,
  session: Stripe.Checkout.Session
) {
  const userId = session.metadata?.user_id;
  const customerId = session.customer as string;

  if (!userId) {
    console.error("No user_id in checkout session metadata");
    return;
  }

  // Update user with Stripe customer ID
  await supabase
    .from("users")
    .update({ stripe_customer_id: customerId })
    .eq("id", userId);
}

async function handleSubscriptionUpsert(
  supabase: SupabaseClient,
  subscription: Stripe.Subscription
) {
  const customerId = subscription.customer as string;
  const priceId = subscription.items.data[0]?.price.id;
  const planId = getPlanFromPriceId(priceId);

  // Find user by Stripe customer ID
  const { data: user } = await supabase
    .from("users")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!user) {
    console.error("User not found for customer:", customerId);
    return;
  }

  // Upsert subscription
  const { data: existingSub } = await supabase
    .from("subscriptions")
    .select("id")
    .eq("stripe_subscription_id", subscription.id)
    .single();

  const subscriptionData = {
    user_id: user.id,
    stripe_subscription_id: subscription.id,
    stripe_customer_id: customerId,
    plan_id: planId,
    status: subscription.status,
    current_period_start: new Date(
      (subscription as any).current_period_start * 1000
    ).toISOString(),
    current_period_end: new Date(
      (subscription as any).current_period_end * 1000
    ).toISOString(),
    cancel_at_period_end: subscription.cancel_at_period_end,
    canceled_at: subscription.canceled_at
      ? new Date(subscription.canceled_at * 1000).toISOString()
      : null,
  };

  if (existingSub) {
    await supabase
      .from("subscriptions")
      .update(subscriptionData)
      .eq("id", existingSub.id);
  } else {
    const { data: newSub } = await supabase
      .from("subscriptions")
      .insert(subscriptionData)
      .select()
      .single();

    // Update user's current subscription
    if (newSub) {
      await supabase
        .from("users")
        .update({ current_subscription_id: newSub.id })
        .eq("id", user.id);
    }
  }

  // Create notification for user
  await supabase.from("notifications").insert({
    user_id: user.id,
    type: "subscription_updated",
    title: "Abonnement mis à jour",
    message: `Votre abonnement ${planId} est maintenant actif.`,
  });
}

async function handleSubscriptionDeleted(
  supabase: SupabaseClient,
  subscription: Stripe.Subscription
) {
  const { data: sub } = await supabase
    .from("subscriptions")
    .select("id, user_id")
    .eq("stripe_subscription_id", subscription.id)
    .single();

  if (sub) {
    // Update subscription status
    await supabase
      .from("subscriptions")
      .update({ status: "canceled" })
      .eq("id", sub.id);

    // Remove from user's current subscription
    await supabase
      .from("users")
      .update({ current_subscription_id: null })
      .eq("id", sub.user_id);

    // Notify user
    await supabase.from("notifications").insert({
      user_id: sub.user_id,
      type: "subscription_canceled",
      title: "Abonnement annulé",
      message:
        "Votre abonnement a été annulé. Vous avez accès au plan gratuit.",
    });
  }
}

async function handleInvoicePaid(
  supabase: SupabaseClient,
  invoice: Stripe.Invoice
) {
  const customerId = invoice.customer as string;
  const subscriptionId = (invoice as any).subscription as string;

  const { data: user } = await supabase
    .from("users")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!user) return;

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("id")
    .eq("stripe_subscription_id", subscriptionId)
    .single();

  // Record payment
  await supabase.from("payments").insert({
    user_id: user.id,
    subscription_id: subscription?.id,
    stripe_payment_intent_id: (invoice as any).payment_intent as string,
    amount_cents: (invoice as any).amount_paid,
    currency: invoice.currency,
    status: "succeeded",
  });
}

async function handleInvoicePaymentFailed(
  supabase: SupabaseClient,
  invoice: Stripe.Invoice
) {
  const customerId = invoice.customer as string;
  const subscriptionId = (invoice as any).subscription as string;

  const { data: user } = await supabase
    .from("users")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!user) return;

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("id")
    .eq("stripe_subscription_id", subscriptionId)
    .single();

  // Record failed payment
  await supabase.from("payments").insert({
    user_id: user.id,
    subscription_id: subscription?.id,
    stripe_payment_intent_id: (invoice as any).payment_intent as string,
    amount_cents: (invoice as any).amount_due,
    currency: invoice.currency,
    status: "failed",
  });

  // Notify user
  await supabase.from("notifications").insert({
    user_id: user.id,
    type: "payment_failed",
    title: "Échec du paiement",
    message:
      "Le paiement de votre abonnement a échoué. Veuillez mettre à jour vos informations de paiement.",
  });
}
