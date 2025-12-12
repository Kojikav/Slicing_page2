import heroImg from "../assets/icon/hero_img.png";

function Hero() {
  return (
    <section className="w-full bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-7">

        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight text-gray-600">
            <span className="text-blue-400">RUANG EKSPRESI</span>: Wadah
            kreatif & Kompetitif Mahasiswa
          </h1>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="px-3 py-1 rounded-full bg-yellow-200 text-gray-700 text-sm">Ideation</span>
            <span className="px-3 py-1 rounded-full bg-green-200 text-gray-700 text-sm">Creation</span>
            <span className="px-3 py-1 rounded-full bg-blue-200 text-gray-700 text-sm">Collaboration</span>
            <span className="px-3 py-1 rounded-full bg-red-200 text-gray-700 text-sm">Guidance & Support</span>
          </div>
        </div>

        <div className="flex-1 max-w-2xl flex justify-center lg:justify-end">
          <div className="rounded-xl max-w-2xl overflow-hidden">
            <img 
              src={heroImg} 
              alt="Hero" className="w-full h-[60vh] lg:w-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;