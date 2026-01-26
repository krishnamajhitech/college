import { news } from "../../data/news";

export default function NewsEvents() {
  return (
    <section className="py-16 bg-gray-100">
      <h2 className="text-center text-3xl font-bold mb-10">
        News & Events
      </h2>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
        {news.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="h-48 w-full object-cover"
            />

            {/* Content */}
            <div className="p-6">
              <p className="text-sm text-gray-500 mb-2">
                {item.date}
              </p>

              <h3 className="text-lg font-semibold mb-3">
                {item.title}
              </h3>

              <button className="text-blue-900 font-medium hover:underline">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
