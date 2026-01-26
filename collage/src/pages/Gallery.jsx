// import React from 'react'

// function Gallery() {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default Gallery
import React from "react";

export default function Gallery() {
  const images = [
    {
      title: "Campus View",
      url: "https://media.istockphoto.com/id/1352606416/photo/young-woman-working-at-home-stock-photo.webp?a=1&b=1&s=612x612&w=0&k=20&c=_coyrIdsF1SFgWKuHE_HBswk7gyTUnZp3Edzek0gYY4=",
    },
    {
      title: "Library & Study Area",
      url: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Computer Lab",
      url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Sports Complex",
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "College Event",
      url: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Graduation Day",
      url: "https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Student Activities",
      url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Seminar & Workshop",
      url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">College Gallery</h1>
        <p className="max-w-2xl mx-auto text-gray-200">
          Explore moments, memories, and milestones from our vibrant
          campus life.
        </p>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg"
            >
              {/* Image */}
              <img
                src={img.url}
                alt={img.title}
                className="h-64 w-full object-cover transform group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                <h3 className="text-white text-lg font-semibold">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
