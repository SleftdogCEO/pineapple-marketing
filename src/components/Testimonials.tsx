export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "We used to dread Tuesday nights. Now it's one of our busiest. Pineapple brought in a crowd we never knew existed—young professionals who actually stick around and order real drinks.",
      author: "Mike R.",
      role: "Owner, The Copper Tap",
      location: "Brooklyn, NY",
    },
    {
      quote:
        "The setup was dead simple. Within a week we had our first Pineapple event, and by the end of the month our Wednesday revenue was up 50%. Can't recommend it enough.",
      author: "Sarah L.",
      role: "Manager, Vine & Barrel",
      location: "Austin, TX",
    },
    {
      quote:
        "What I love is the quality of people Pineapple brings in. They're respectful, they tip well, and they come back. We've built a whole new regular crowd from this.",
      author: "James K.",
      role: "Owner, The Study Bar",
      location: "Chicago, IL",
    },
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Bar Owners Say
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our partner venues have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl p-8 shadow-sm border border-secondary"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-foreground mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div>
                <div className="font-semibold text-foreground">{testimonial.author}</div>
                <div className="text-sm text-muted">{testimonial.role}</div>
                <div className="text-sm text-muted">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-background rounded-full px-6 py-3 shadow-sm border border-secondary">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-xs font-medium text-primary"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div className="text-sm">
              <span className="font-semibold text-foreground">50+ venues</span>
              <span className="text-muted"> already partnered</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
