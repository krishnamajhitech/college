import { departments } from "../../data/departments";

export default function Departments() {
  return (
    <section className="bg-blue-900 text-white py-16">
      <h2 className="text-center text-3xl font-bold mb-10">
        Our Departments
      </h2>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-6">
        {departments.map((dep) => (
          <div
            key={dep.name}
            className="bg-white text-gray-800 rounded-xl overflow-hidden shadow"
          >
            {/* Department Image */}
            <img
              src={dep.image}
              alt={dep.name}
              className="h-40 w-full object-cover"
            />

            {/* Content */}
            <div className="p-6">
              <h3 className="font-semibold mb-3 text-lg">
                {dep.name}
              </h3>

              <button className="text-blue-900 font-medium hover:underline">
                Learn More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
