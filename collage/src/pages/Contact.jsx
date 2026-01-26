import React from "react";

export default function Contact() {
  const team = [
    {
      name: "Dr. Robert Williams",
      role: "Chief Executive Officer",
      img: "https://images.unsplash.com/photo-1603415526960-f7e0328f7da0?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Dr. Sarah Johnson",
      role: "Principal",
      img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Mr. Daniel Lee",
      role: "Senior Faculty",
      img: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Ms. Emily Carter",
      role: "Accounts Officer",
      img: "https://images.unsplash.com/photo-1589571894960-20bbe2828c78?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="bg-blue-900 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
        <p className="max-w-2xl mx-auto text-gray-200">
          We are here to assist parents and students with all your
          inquiries.
        </p>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-2">📍 Address</h3>
            <p className="text-gray-600">
              123 College Road, Knowledge City, India
            </p>
          </div>

          <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-2">📞 Phone</h3>
            <p className="text-gray-600">+91 98765 43210</p>
            <p className="text-gray-600">+91 91234 56789</p>
          </div>

          <div className="p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-2">✉️ Email</h3>
            <p className="text-gray-600">info@college.edu</p>
            <p className="text-gray-600">admissions@college.edu</p>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto rounded-xl overflow-hidden shadow-lg">
          <iframe
            title="College Location"
            src="https://www.google.com/maps?q=college&output=embed"
            className="w-full h-[400px] border-0"
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* Leadership & Staff */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Leadership & Staff
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow group overflow-hidden hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="p-4 text-center">
                  <h4 className="font-semibold text-lg">
                    {member.name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
