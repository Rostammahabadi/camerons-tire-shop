export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-6">
              Your Windsor Park
              <br />
              Tire Experts
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Cameron&apos;s Tire Shop is a cornerstone of the Windsor Park
                neighborhood on Cameron Road. We&apos;ve built our reputation
                the old-fashioned way — through honest pricing, quality work,
                and treating every customer like a neighbor.
              </p>
              <p>
                Whether you need a quick patch on your lunch break or a full
                set of tires for your family SUV, our experienced team gets
                the job done fast and right. No upsells, no runaround — just
                straightforward tire service you can count on.
              </p>
              <p>
                With over 490 Google reviews and consistently high ratings
                across every platform, our customers speak for us. We&apos;re
                proud to be Austin&apos;s go-to tire shop.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            <StatCard number="491+" label="Google Reviews" />
            <StatCard number="4.6" label="Star Rating" />
            <StatCard number="6" label="Days a Week" />
            <StatCard number="100%" label="Walk-In Friendly" />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
      <div className="text-3xl sm:text-4xl font-black text-accent mb-1">
        {number}
      </div>
      <div className="text-gray-400 text-sm">{label}</div>
    </div>
  );
}
