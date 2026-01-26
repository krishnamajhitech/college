export default function Admissions() {
  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative h-[50vh] bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1532&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl font-bold mb-4">Admissions 2026</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            Take the first step towards a bright academic future
          </p>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 rounded-xl shadow">
            <div className="text-4xl mb-3">🎓</div>
            <h3 className="font-semibold text-lg mb-2">
              Quality Education
            </h3>
            <p className="text-gray-600">
              Industry-aligned curriculum with expert faculty.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow">
            <div className="text-4xl mb-3">🏫</div>
            <h3 className="font-semibold text-lg mb-2">
              Modern Campus
            </h3>
            <p className="text-gray-600">
              Smart classrooms, labs, and facilities.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow">
            <div className="text-4xl mb-3">💼</div>
            <h3 className="font-semibold text-lg mb-2">
              Career Support
            </h3>
            <p className="text-gray-600">
              Strong placements and industry exposure.
            </p>
          </div>
        </div>
      </section>

      {/* Admission Form Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <img
            src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=900&q=80"
            alt="Admission"
            className="rounded-xl shadow-lg"
          />

          {/* Form */}
          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-3xl font-bold mb-6">
              Admission Enquiry Form
            </h2>

            <form className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">
                  Student Name
                </label>
                <input
                  type="text"
                  placeholder="Enter student name"
                  className="w-full border rounded px-4 py-2 focus:outline-none focus:ring"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Parent / Guardian Name
                </label>
                <input
                  type="text"
                  placeholder="Enter parent name"
                  className="w-full border rounded px-4 py-2 focus:outline-none focus:ring"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="example@email.com"
                  className="w-full border rounded px-4 py-2 focus:outline-none focus:ring"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full border rounded px-4 py-2 focus:outline-none focus:ring"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Interested Course
                </label>
                <select className="w-full border rounded px-4 py-2">
                  <option>Computer Science</option>
                  <option>Engineering</option>
                  <option>Business Administration</option>
                  <option>Arts & Humanities</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition"
              >
                Submit Admission Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
