import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";

type Currency = "USD" | "INR" | "EUR";
type BillingPeriod = "monthly" | "annual";

const prices: Record<Currency, Record<BillingPeriod, Record<string, number>>> = {
  USD: {
    monthly: { starter: 29, pro: 79, enterprise: 299 },
    annual: { starter: 279, pro: 759, enterprise: 2871 },
  },
  INR: {
    monthly: { starter: 2400, pro: 6500, enterprise: 24500 },
    annual: { starter: 23040, pro: 62400, enterprise: 235440 },
  },
  EUR: {
    monthly: { starter: 26, pro: 71, enterprise: 269 },
    annual: { starter: 250, pro: 682, enterprise: 2583 },
  },
};

const currencySymbols: Record<Currency, string> = {
  USD: "$",
  INR: "₹",
  EUR: "€",
};

const plans = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for individuals and small projects",
    features: [
      "Up to 1,000 AI API calls",
      "Basic analytics",
      "Email support",
      "Standard data retention",
      "1 user account",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "Ideal for growing teams",
    features: [
      "Up to 100,000 AI API calls",
      "Advanced analytics",
      "Priority support",
      "Extended data retention",
      "Up to 10 users",
      "Custom integrations",
      "API access",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large-scale operations",
    features: [
      "Unlimited API calls",
      "Real-time analytics",
      "24/7 dedicated support",
      "Unlimited data retention",
      "Unlimited users",
      "Custom integrations",
      "SLA guarantee",
      "Private deployment",
    ],
  },
];

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");

  const getPrice = (planId: string) => {
    return prices[currency][billingPeriod][planId as keyof typeof prices[Currency][BillingPeriod]];
  };

  const annualDiscount = 20;

  return (
    <section id="pricing" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </h2>
          <p className="text-lg sm:text-xl text-foreground/70 max-w-3xl mx-auto">
            Choose the right plan and scale as you grow. All plans include 14-day free trial, no credit card required.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-16">
          {/* Currency Switcher */}
          <div className="flex gap-2 glass-card p-1 rounded-xl">
            {(["USD", "INR", "EUR"] as const).map((curr) => (
              <button
                key={curr}
                onClick={() => setCurrency(curr)}
                className={`px-4 py-2 rounded-lg transition-all font-semibold ${
                  currency === curr
                    ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {currencySymbols[curr]}
                {curr}
              </button>
            ))}
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center gap-4 glass-card p-1 rounded-xl">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-4 py-2 rounded-lg transition-all font-semibold ${
                billingPeriod === "monthly"
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("annual")}
              className={`px-4 py-2 rounded-lg transition-all font-semibold ${
                billingPeriod === "annual"
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              Annual
              <span className="ml-2 text-xs bg-pink-500/30 text-pink-300 px-2 py-1 rounded">
                Save {annualDiscount}%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {plans.map((plan, idx) => (
            <div
              key={plan.id}
              className={`glass-card-hover relative rounded-2xl overflow-hidden transition-all ${
                plan.popular ? "md:scale-105 md:border-2 md:border-cyan-500/50 md:-mb-4" : ""
              }`}
              style={{
                animation: `slide-up 0.6s ease-out ${idx * 0.15}s both`,
              }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-cyan-500 to-purple-500 px-4 py-2 text-center text-white text-sm font-bold">
                  Most Popular
                </div>
              )}

              {/* Card Content */}
              <div className={`p-8 sm:p-10 ${plan.popular ? "pt-16" : ""}`}>
                {/* Plan Name */}
                <h3 className="text-3xl font-bold mb-3">{plan.name}</h3>
                <p className="text-foreground/65 text-sm mb-8 leading-relaxed h-10">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-8 pb-8 border-b border-white/10">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold gradient-text">
                      {currencySymbols[currency]}
                      {getPrice(plan.id)}
                    </span>
                    <span className="text-foreground/60 text-lg">
                      / {billingPeriod === "monthly" ? "month" : "year"}
                    </span>
                  </div>
                  {billingPeriod === "annual" && (
                    <p className="text-sm text-green-400 font-semibold mt-3">
                      💰 Save {annualDiscount}% annually
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-4 rounded-xl font-bold text-lg mb-8 transition-all group flex items-center justify-center gap-2 active:scale-95 ${
                    plan.popular
                      ? "bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105"
                      : "glass-card-hover hover:scale-105"
                  }`}
                >
                  Get Started
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-2 transition-transform"
                  />
                </button>

                {/* Features List */}
                <div className="space-y-4">
                  <p className="text-sm font-semibold text-foreground/60 mb-4">Includes:</p>
                  {plan.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 text-foreground/80 group"
                      style={{
                        animation: `slide-up 0.6s ease-out ${0.3 + idx * 0.08}s both`,
                      }}
                    >
                      <Check
                        size={20}
                        className="text-cyan-400 flex-shrink-0 mt-0.5 group-hover:scale-125 transition-transform"
                      />
                      <span className="group-hover:text-foreground transition-colors">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500 to-purple-500 opacity-5 rounded-full blur-3xl"></div>
            </div>
          ))}
        </div>

        {/* FAQ Note */}
        <div className="text-center mt-16">
          <p className="text-foreground/70 mb-4">
            All plans include 14-day free trial. No credit card required.
          </p>
          <button className="glass-card-hover px-6 py-3 rounded-lg font-semibold">
            Compare Plans
          </button>
        </div>
      </div>
    </section>
  );
}
