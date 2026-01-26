export default function About() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10">
        <img
          src="https://media.istockphoto.com/id/2226385991/photo/happy-group-of-students-studying-together-at-the-library.jpg?s=612x612&w=0&k=20&c=vWPb1EEtb6Rap3-G_G6tdYlsR8qrg0KUbSY2MGBYG1I="
          alt="Campus"
          className="rounded-xl"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">
            About Our College
          </h2>
          <p className="mb-4">
            Providing quality education since 1995 with
            world-class infrastructure and faculty.
          </p>

          <div className="flex gap-4">
            <div className="p-4 shadow rounded">
              <h4 className="font-semibold">Our Vision</h4>
              <p>Empower students globally</p>
            </div>
            <div className="p-4 shadow rounded">
              <h4 className="font-semibold">Our Mission</h4>
              <p>Deliver excellence in education</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
