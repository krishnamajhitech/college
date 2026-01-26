import { stats } from "../../data/stats";

export default function Stats() {
  return (
    <section className="-mt-16 relative z-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg grid grid-cols-2 md:grid-cols-4 p-6 gap-6">
          {stats.map((item, i) => (
            <div key={i} className="text-center">
              <h3 className="text-2xl font-bold text-blue-900">
                {item.value}
              </h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
