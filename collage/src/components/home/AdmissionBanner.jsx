export default function AdmissionBanner() {
  return (
    <section
      className="relative py-20 text-center text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6">
          Admissions Open for 2026
        </h2>

        <p className="mb-8 text-lg text-gray-200">
          Join a vibrant academic community committed to excellence,
          innovation, and global impact.
        </p>

        <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium transition">
          Apply Now
        </button>
      </div>
    </section>
  );
}
