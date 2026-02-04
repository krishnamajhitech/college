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
            Contact & Developer
          </h4>

          <p className="text-gray-200 mb-3">
            📞 +977 9816768262
          </p>
          <p className="text-gray-200 mb-3">
            ✉️ krishna.majhi.tech@gmail.com
          </p>
          <p className="text-gray-200 mb-4">
            📍 Siraha, Belaha, Nepal
          </p>

          <a
            href="https://portfolio-3sa3.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 px-5 py-2.5 bg-white text-blue-900 font-semibold rounded-lg shadow-md hover:bg-blue-100 hover:scale-105 transition-all duration-300"
          >
            🌐 Visit My Portfolio & Contact Me
          </a>
        </div>

        {/* Map (Updated) */}
        <div>
          <h4 className="text-xl font-semibold mb-4">
            Our Location
          </h4>
          <iframe
            title="Belaha Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d927.8835210407395!2d86.21159112867183!3d26.698296066513333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec21c8d0c19c21%3A0x99dcf35f3a9355bc!2sBelaha!5e1!3m2!1sen!2snp!4v1770232745155!5m2!1sen!2snp"
            className="w-full h-48 rounded-lg border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/20 py-4 text-center">
        <p className="text-sm text-gray-300">
          © 2026 College Name. Designed & Developed by{" "}
          <a
            href="https://portfolio-3sa3.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white font-medium"
          >
            Krishna Majhi
          </a>
        </p>
      </div>
    </footer>
  );
}
