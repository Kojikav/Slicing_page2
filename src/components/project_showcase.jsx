import showcaseImg from "../assets/icon/showcase/showcase_img.png";
import leftArrow from "../assets/icon/showcase/previous.png";
import rightArrow from "../assets/icon/showcase/next.png";
import avatarImg from "../assets/icon/showcase/budi_santoso.png";
import liveDemoIcon from "../assets/icon/showcase/live_demo.png";


function ProjectShowcase() {
return (
    <section className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-extrabold text-gray-700">
                    Showcase <span className="text-blue-500">Student Projects</span>
                </h2>
                <p className="text-gray-500 text-sm mt-2">
                    Karya-karya inovatif yang telah dihasilkan oleh mahasiswa dalam program Ruang Ekspresi
                </p>
            </div>

            <div className="relative bg-red-50 rounded-2xl shadow-lg px-20 py-10">            
                <div className="flex flex-col lg:flex-row items-center gap-10">

                    <div className="flex-1">
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                            UI/UX Design
                        </span>

                        <h3 className="text-2xl font-bold text-gray-800 mt-4">
                            Creative Portfolio Platform
                        </h3>

                        <p className="text-gray-600 text-sm mt-3 leading-relaxed max-w-md">
                            Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas.
                        </p>

                        <div className="mt-6">
                            <p className="font-semibold text-gray-700">Tim Pembuat :</p>

                            <ul className="mt-3 flex flex-col gap-2">
                                {[1, 2, 3].map((i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <img 
                                            src={avatarImg}
                                            alt="Avatar"
                                            className="w-9 h-9 rounded-full border object-cover"
                                        />
                                        <div>
                                            <p className="font-semibold text-gray-700">Budi Santoso</p>
                                            <p className="text-gray-500 text-xs">Frontend Developer</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button className="mt-6 px-5 py-2 bg-blue-500 text-white rounded-md text-sm hover:bg-blue-700 flex items-center">
                            <img src={liveDemoIcon} alt="Live Demo" className="w-4 inline-block mr-2" />
                            Live Demo
                        </button>
                    </div>

                    <div className="flex-1">
                        <img 
                            src={showcaseImg}
                            alt="Showcase"
                            className="rounded-xl object-cover"
                        />
                    </div>

                </div>

                <button className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex justify-center items-center hover:bg-gray-100 z-10">
                    <img src={leftArrow} alt="previous" className="w-8" />
                </button>

                <button className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex justify-center items-center hover:bg-gray-100 z-10">
                    <img src={rightArrow} alt="next" className="w-8" />
                </button>

            </div>
        </div>
    </section>
);
}

export default ProjectShowcase;