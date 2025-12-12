import avatarImg from "../assets/icon/showcase/budi_santoso.png";

function TestimonialCard({ name, role, text, avatar }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow min-w-[320px] flex-shrink-0">
      <div className="flex items-center gap-3 mb-4">
        <img 
          src={avatar}
          alt={name}
          className="w-14 h-14 rounded-full object-cover"
        />
        <div>
          <h4 className="font-bold text-gray-800">{name}</h4>
          <p className="text-sm text-blue-600">{role}</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">
        {text}
      </p>
    </div>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      avatar: avatarImg,
      text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain"
    },
    {
      id: 2,
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      avatar: avatarImg,
      text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain"
    },
    {
      id: 3,
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      avatar: avatarImg,
      text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain"
    },
    {
      id: 4,
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      avatar: avatarImg,
      text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain"
    },
    {
      id: 5,
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      avatar: avatarImg,
      text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain"
    },
    {
      id: 6,
      name: "Budi Santoso",
      role: "Mahasiswa Sistem Informasi",
      avatar: avatarImg,
      text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain"
    }
  ];

  const firstRow = testimonials.slice(0, 3);
  const secondRow = testimonials.slice(3, 6);

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex flex-col gap-6 min-w-max">

            <div className="flex gap-6">
              {firstRow.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  name={testimonial.name}
                  role={testimonial.role}
                  text={testimonial.text}
                  avatar={testimonial.avatar}
                />
              ))}
            </div>

            <div className="flex gap-6">
              {secondRow.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  name={testimonial.name}
                  role={testimonial.role}
                  text={testimonial.text}
                  avatar={testimonial.avatar}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { TestimonialCard };
export default TestimonialsSection;