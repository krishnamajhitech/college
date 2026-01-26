export default function Gallery() {
  const images = [
    "https://plus.unsplash.com/premium_photo-1682974406944-099e0b2a7ace?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&w=600&q=80",
  ];

  return (
    <section className="py-16 bg-blue-900 text-white">
      <h2 className="text-center text-3xl font-bold mb-8">
        Photo Gallery
      </h2>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-4">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="College Gallery"
            className="rounded-xl h-56 w-full object-cover"
          />
        ))}
      </div>
    </section>
  );
}
