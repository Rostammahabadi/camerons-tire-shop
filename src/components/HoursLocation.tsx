const hours = [
  { day: "Monday", time: "8:00 AM – 6:30 PM" },
  { day: "Tuesday", time: "8:00 AM – 6:30 PM" },
  { day: "Wednesday", time: "8:00 AM – 6:30 PM" },
  { day: "Thursday", time: "8:00 AM – 6:30 PM" },
  { day: "Friday", time: "8:00 AM – 6:30 PM" },
  { day: "Saturday", time: "8:00 AM – 6:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function HoursLocation() {
  return (
    <section id="hours" className="py-20 sm:py-28 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Visit Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
            Hours &amp; Location
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Hours */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Business Hours
            </h3>
            <div className="space-y-3">
              {hours.map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between items-center py-2 border-b border-white/5 last:border-0"
                >
                  <span className="text-gray-300">{h.day}</span>
                  <span
                    className={
                      h.time === "Closed"
                        ? "text-red-400 font-medium"
                        : "text-white font-medium"
                    }
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Our Location
            </h3>

            <div className="space-y-6">
              <div>
                <p className="text-white font-medium text-lg">
                  5303 Cameron Rd
                </p>
                <p className="text-gray-400">Austin, TX 78723</p>
                <p className="text-gray-400 text-sm mt-1">
                  Windsor Park neighborhood, on Cameron Road
                </p>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">Phone</p>
                <a
                  href="tel:+15122762006"
                  className="text-accent hover:text-accent-hover text-lg font-bold transition-colors"
                >
                  (512) 276-2006
                </a>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">Follow Us</p>
                <a
                  href="https://facebook.com/cameronstireshop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-accent transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </a>
              </div>

              <a
                href="https://maps.google.com/?q=5303+Cameron+Rd+Austin+TX+78723"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-primary-dark font-semibold px-6 py-3 rounded-xl transition-colors w-full"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Get Directions on Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Embedded Map */}
        <div className="mt-12 rounded-2xl overflow-hidden border border-white/10 h-80">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3444.6!2d-97.7!3d30.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b5e0e5b6a5e7%3A0x1!2s5303+Cameron+Rd%2C+Austin%2C+TX+78723!5e0!3m2!1sen!2sus!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Cameron's Tire Shop location"
          />
        </div>
      </div>
    </section>
  );
}
