export default function Footer() {
  return (
    <footer className="bg-primary-dark border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-primary-dark font-black text-sm">
                C
              </div>
              <span className="text-white font-bold">
                Cameron&apos;s Tire Shop
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Austin&apos;s trusted neighborhood tire shop serving the Windsor
              Park community with quality tires and honest service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <a href="#services" className="block text-gray-400 hover:text-accent transition-colors">
                Services
              </a>
              <a href="#about" className="block text-gray-400 hover:text-accent transition-colors">
                About Us
              </a>
              <a href="#testimonials" className="block text-gray-400 hover:text-accent transition-colors">
                Reviews
              </a>
              <a href="#hours" className="block text-gray-400 hover:text-accent transition-colors">
                Hours &amp; Location
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <a href="tel:+15122762006" className="block hover:text-accent transition-colors">
                (512) 276-2006
              </a>
              <p>5303 Cameron Rd</p>
              <p>Austin, TX 78723</p>
              <a
                href="https://facebook.com/cameronstireshop"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-accent transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Cameron&apos;s Tire Shop. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
