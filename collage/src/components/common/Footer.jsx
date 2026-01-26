export default function Footer() {
  return (
    <footer
      className="relative bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-900/90"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-10">
        {/* College Info */}
        <div>
          <h3 className="text-2xl font-bold mb-4">
            College Name
          </h3>
          <p className="text-gray-200">
            Providing quality education since 1995 with
            world-class faculty and modern infrastructure.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold mb-4">
            Contact Us
          </h4>
          <p className="text-gray-200 mb-2">
            📞 +977 9816768262
          </p>
          <p className="text-gray-200 mb-2">
            ✉️ info@college.edu
          </p>
          <p className="text-gray-200">
            📍 Siraha, Belaha ,Nepal
          </p>
        </div>

        {/* Map */}
        <div>
          <h4 className="text-xl font-semibold mb-4">
            Our Location
          </h4>
          <iframe
            title="College Location"
            src="https://www.google.com/maps?q=Delhi%20University&output=embed"
            className="w-full h-48 rounded-lg border-0"
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/20 py-4 text-center">
        <p className="text-sm text-gray-300">
          © 2026 College Name. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
