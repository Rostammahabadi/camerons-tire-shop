const testimonials = [
  {
    quote:
      "Good prices, great service, low wait time, good selection of tires.",
    author: "Google Reviewer",
    stars: 5,
  },
  {
    quote:
      "Good used tires for sale and staff is super friendly.",
    author: "Google Reviewer",
    stars: 5,
  },
  {
    quote:
      "Fast, affordable, and honest. I've been coming here for years and they always take care of me. Best tire shop in Austin!",
    author: "Yelp Reviewer",
    stars: 5,
  },
  {
    quote:
      "They had exactly what I needed and got me in and out in no time. Prices are way better than the big chain stores.",
    author: "Facebook Reviewer",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mt-2 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what real
            customers have to say about Cameron&apos;s Tire Shop.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <svg
                    key={j}
                    className="w-5 h-5 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-primary-dark text-lg leading-relaxed mb-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="text-muted text-sm font-medium">— {t.author}</p>
            </div>
          ))}
        </div>

        {/* Review platforms */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-muted">
          <div className="flex items-center gap-2">
            <span className="font-bold text-primary-dark">Google</span>
            <span>491 reviews · 4.6★</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-primary-dark">Yelp</span>
            <span>50 reviews · 4.6★</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-primary-dark">Facebook</span>
            <span>4.6/5 rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
