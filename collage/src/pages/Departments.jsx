export default function Departments() {
  const departments = [
    {
      name: "Computer Science",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      description:
        "Cutting-edge programs in software, AI, data science, and computing.",
    },
    {
      name: "Business Administration",
      image:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      description:
        "Develop leadership, management, and entrepreneurial skills.",
    },
    {
      name: "Engineering",
      image:
        "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&q=80",
      description:
        "Hands-on engineering education with real-world applications.",
    },
  ];

  return (
    <section className="min-h-[60vh] px-4 py-16 max-w-7xl mx-auto">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-4 text-center">
        Our Departments
      </h1>

      <p className="text-gray-600 mb-12 text-center max-w-2xl mx-auto">
        Explore our academic departments designed to empower students
        with knowledge, skills, and real-world experience.
      </p>

      {/* Department Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {departments.map((dep) => (
          <div
            key={dep.name}
            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
          >
            {/* Image */}
            <img
              src={dep.image}
              alt={dep.name}
              className="h-56 w-full object-cover"
            />

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3">
                {dep.name}
              </h3>

              <p className="text-gray-600 mb-4">
                {dep.description}
              </p>

              <button className="text-blue-700 font-medium hover:underline">
                Learn More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
