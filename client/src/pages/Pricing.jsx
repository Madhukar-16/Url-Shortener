import { Check } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { cn } from "../lib/utils";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["100 links / month", "Basic click analytics", "QR codes"],
    cta: "Get started",
    variant: "outline",
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    features: [
      "Unlimited links",
      "Advanced analytics",
      "Custom short domains",
      "Priority support",
    ],
    cta: "Start free trial",
    variant: "primary",
    featured: true,
  },
  {
    name: "Team",
    price: "$39",
    period: "per month",
    features: [
      "Everything in Pro",
      "5 team seats",
      "Shared link workspaces",
      "SSO",
    ],
    cta: "Contact sales",
    variant: "outline",
  },
];

export default function Pricing() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          Simple, transparent <span className="text-gradient">pricing</span>
        </h1>
        <p className="mt-3 text-muted-light dark:text-muted-dark">
          Start free. Upgrade when your links start doing real work.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "relative",
              plan.featured && "border-brand-indigo shadow-glow"
            )}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-xs font-medium text-white">
                Most popular
              </span>
            )}
            <CardContent className="pt-8">
              <h3 className="font-display text-lg font-semibold">
                {plan.name}
              </h3>
              <p className="mt-3">
                <span className="font-display text-3xl font-semibold">
                  {plan.price}
                </span>
                <span className="text-sm text-muted-light dark:text-muted-dark">
                  {" "}
                  / {plan.period}
                </span>
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-success" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant={plan.variant} className="mt-8 w-full">
                {plan.cta}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
