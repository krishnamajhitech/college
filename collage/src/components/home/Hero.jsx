export default function Hero() {
  return (
    <section
      className="h-[90vh] bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-white text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold">
          Welcome to Our College
        </h1>

        <p className="mt-3 mb-6 text-lg md:text-xl max-w-2xl">
          Empowering Education for a Brighter Future
        </p>

        <div className="flex gap-4">
          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg transition">
            Apply for Admission
          </button>

          <button className="bg-white text-blue-900 hover:bg-gray-100 px-6 py-3 rounded-lg transition">
            View Courses →
          </button>
        </div>
      </div>
    </section>
  );
}
