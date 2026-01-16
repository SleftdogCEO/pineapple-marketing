export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      description: "Perfect for trying out Pineapple",
      price: "Free",
      priceDetail: "No monthly fees",
      features: [
        "Listed as a partner venue",
        "Basic venue profile",
        "QR codes for check-ins",
        "Monthly performance reports",
        "Standard support",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Featured",
      description: "Maximum visibility and engagement",
      price: "$199",
      priceDetail: "per month",
      features: [
        "Everything in Starter, plus:",
        "Featured placement in app",
        "Priority event scheduling",
        "Custom promotional materials",
        "Dedicated account manager",
        "Real-time analytics dashboard",
        "Co-branded marketing campaigns",
      ],
      cta: "Become Featured",
      highlighted: true,
    },
    {
      name: "Enterprise",
      description: "For bar groups and chains",
      price: "Custom",
      priceDetail: "Contact us",
      features: [
        "Everything in Featured, plus:",
        "Multi-location management",
        "Custom integrations",
        "Exclusive event types",
        "White-label options",
        "Priority feature requests",
        "Quarterly strategy sessions",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Partnership Plans
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Start free and upgrade as you grow. No long-term contracts, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 ${
                tier.highlighted
                  ? "bg-primary text-white ring-4 ring-primary/20 scale-105"
                  : "bg-background border border-secondary"
              }`}
            >
              <div className="mb-6">
                <h3 className={`text-xl font-semibold ${tier.highlighted ? "text-white" : "text-foreground"}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mt-1 ${tier.highlighted ? "text-white/70" : "text-muted"}`}>
                  {tier.description}
                </p>
              </div>

              <div className="mb-6">
                <span className={`text-4xl font-bold ${tier.highlighted ? "text-white" : "text-foreground"}`}>
                  {tier.price}
                </span>
                <span className={`text-sm ml-2 ${tier.highlighted ? "text-white/70" : "text-muted"}`}>
                  {tier.priceDetail}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        tier.highlighted ? "text-white" : "text-primary"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className={tier.highlighted ? "text-white/90" : "text-muted"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full text-center py-3 px-6 rounded-full font-medium transition-colors ${
                  tier.highlighted
                    ? "bg-white text-primary hover:bg-white/90"
                    : "bg-primary text-white hover:bg-primary-dark"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted">
            All plans include our satisfaction guarantee.{" "}
            <a href="#contact" className="text-primary hover:underline">
              Questions? Let&apos;s chat.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
