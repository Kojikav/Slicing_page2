import iconIdea from "../assets/icon/lampu.png";
import iconCreation from "../assets/icon/perkakas.png";
import iconCollab from "../assets/icon/peoples.png";
import iconGuidance from "../assets/icon/toga.png";

function Pillars() {
  const items = [
    {
      title: "Ideation",
      desc: "Mengembangkan ide-ide kreatif dan inovatif melalui brainstorming dan workshop ideation yang terarah.",
      color: "bg-yellow-300",
      icon: iconIdea,
    },
    {
      title: "Creation",
      desc: "Mewujudkan ide menjadi karya nyata dengan dukungan tools dan teknologi terkini.",
      color: "bg-green-300",
      icon: iconCreation,
    },
    {
      title: "Collaboration",
      desc: "Bekerja sama dalam tim multidisiplin untuk menciptakan solusi yang komprehensif.",
      color: "bg-blue-300",
      icon: iconCollab,
    },
    {
      title: "Guidance & Support",
      desc: "Mendapatkan bimbingan dari mentor berpengalaman dan akses ke berbagai resources pembelajaran.",
      color: "bg-red-300",
      icon: iconGuidance,
    },
  ];

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">

        <h2 className="text-2xl lg:text-3xl font-bold text-gray-700">
          Empat Pilar <span className="text-blue-400">Ruang Ekspresi</span>
        </h2>

        <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
          Komprehensif yang dirancang untuk mengembangkan potensi kreatif mahasiswa melalui pendekatan holistik.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {items.map((item, index) => (
            <div
              key={index}
              className={`p-7 rounded-xl shadow-md ${item.color} flex flex-col items-center text-center`}
            >
              <img src={item.icon} alt={item.title} className="w-12 h-12 mb-4" />

              <h3 className="font-bold text-gray-700 text-lg">{item.title}</h3>

              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pillars;
