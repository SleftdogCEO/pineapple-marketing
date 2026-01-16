export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Partner With Us",
      description:
        "Sign up as a venue partner. We'll set you up with everything you need—a dedicated profile, QR codes, and promotional materials.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "We Bring the Crowd",
      description:
        "Pineapple users see your venue as a featured spot for weeknight networking. They match with others heading to your bar.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Guests Connect IRL",
      description:
        "Users show up, grab a drink, and meet their match. The app facilitates introductions with fun icebreakers and conversation starters.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
    },
    {
      number: "04",
      title: "You Reap the Rewards",
      description:
        "More foot traffic, more drinks sold, and a reputation as the go-to spot for young professionals. Win-win.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How Pineapple Works
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Simple for you, fun for your customers. Here&apos;s how we turn your slow nights into busy ones.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-background rounded-2xl p-6 shadow-sm border border-secondary hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  {step.icon}
                </div>
                <span className="text-3xl font-bold text-primary/20">{step.number}</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Why Monday–Wednesday?
          </h3>
          <p className="text-lg text-white/80 max-w-3xl mx-auto mb-6">
            These are traditionally the slowest nights for bars. By hosting Pineapple events,
            you transform dead time into prime time. Young professionals love mid-week networking—it
            breaks up the work week and feels more intentional than weekend chaos.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-white/10 rounded-xl px-6 py-3">
              <div className="text-2xl font-bold">62%</div>
              <div className="text-sm text-white/70">prefer weeknight events</div>
            </div>
            <div className="bg-white/10 rounded-xl px-6 py-3">
              <div className="text-2xl font-bold">3x</div>
              <div className="text-sm text-white/70">more meaningful conversations</div>
            </div>
            <div className="bg-white/10 rounded-xl px-6 py-3">
              <div className="text-2xl font-bold">85%</div>
              <div className="text-sm text-white/70">return to the same venue</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
