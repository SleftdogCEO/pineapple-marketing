"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How does Pineapple make money?",
    answer:
      "We offer tiered partnership plans. Our free Starter plan gets you listed and brings foot traffic at no cost. Featured and Enterprise plans offer premium placement and additional marketing support for a monthly fee. We never take a cut of your sales.",
  },
  {
    question: "What kind of crowd does Pineapple attract?",
    answer:
      "Our users are typically young professionals aged 25-35 looking to expand their network in a casual setting. They're employed, educated, and looking for meaningful connections—not a rowdy night out. Think after-work drinks, not last call chaos.",
  },
  {
    question: "How much work is this for my staff?",
    answer:
      "Minimal. Pineapple events are self-organizing through the app. Your staff just needs to be aware that it's a Pineapple night and maybe help with a small QR code check-in area. We handle all the matchmaking and introductions through the app.",
  },
  {
    question: "Can I choose which nights to host events?",
    answer:
      "Absolutely. You have full control over your availability. Most partners start with one night per week (typically Tuesday or Wednesday) and expand from there based on results.",
  },
  {
    question: "What if it doesn't work for my venue?",
    answer:
      "We offer a no-questions-asked trial period. If you don't see results in the first month, you can walk away with zero obligations. We're confident you'll see the value, but we want you to feel secure trying it out.",
  },
  {
    question: "Do I need to offer drink specials?",
    answer:
      "Not required, but many partners find that a modest happy hour special (like $2 off cocktails) helps seal the deal. It's totally up to you—Pineapple works either way.",
  },
  {
    question: "How do I track results?",
    answer:
      "All partners get access to our dashboard showing check-ins, repeat visitors, and event performance. Featured partners get real-time analytics and deeper insights into customer behavior.",
  },
  {
    question: "Is there a long-term contract?",
    answer:
      "No contracts. All plans are month-to-month. We believe in earning your business every single month, not locking you in.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted">
            Everything you need to know about partnering with Pineapple.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-background rounded-xl border border-secondary overflow-hidden"
            >
              <button
                className="w-full text-left px-6 py-4 flex items-center justify-between gap-4"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-foreground">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-muted flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-muted">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted">
            Still have questions?{" "}
            <a href="#contact" className="text-primary hover:underline font-medium">
              Reach out to our team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
