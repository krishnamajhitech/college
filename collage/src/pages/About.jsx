export default function About() {
  const facilities = [
    {
      name: "Library & Research Center",
      image:
        "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Computer Labs",
      image:
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Sports Complex",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Hostel & Cafeteria",
      image:
        "https://images.unsplash.com/photo-1619810230359-b2c2f61c49cd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative h-[60vh] bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl font-bold mb-4">About Our College</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            A legacy of excellence in education, innovation, and global impact.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://media.istockphoto.com/id/477633485/photo/team-of-successful-university-graduates-raising-their-convocation-caps.webp?a=1&b=1&s=612x612&w=0&k=20&c=RyBYSFh2qXVzQdZHfAKXkZxB9ymAMyg5PI0NCFUTGSE="
            alt="Campus"
            className="rounded-xl shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
            <p className="text-gray-600 mb-6">
              Established in 1995, our college is committed to delivering
              high-quality education with a focus on innovation, research, and
              holistic student development.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold">Experienced Faculty</h4>
                <p className="text-sm text-gray-600">
                  Learn from industry experts and scholars.
                </p>
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold">Modern Infrastructure</h4>
                <p className="text-sm text-gray-600">
                  Smart classrooms and advanced labs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section with Images */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Facilities
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {facilities.map((facility) => (
              <div
                key={facility.name}
                className="bg-white rounded-xl shadow overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={facility.image}
                  alt={facility.name}
                  className="h-40 w-full object-cover"
                />

                <div className="p-5 text-center">
                  <h4 className="font-semibold text-lg">
                    {facility.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Why Choose Us</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border border-white/20 rounded-xl">
              <h4 className="font-semibold mb-2">Academic Excellence</h4>
              <p className="text-gray-200">
                Industry-aligned curriculum and research focus.
              </p>
            </div>

            <div className="p-6 border border-white/20 rounded-xl">
              <h4 className="font-semibold mb-2">Career Opportunities</h4>
              <p className="text-gray-200">
                Strong placement support and alumni network.
              </p>
            </div>

            <div className="p-6 border border-white/20 rounded-xl">
              <h4 className="font-semibold mb-2">Global Exposure</h4>
              <p className="text-gray-200">
                International collaborations and programs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
