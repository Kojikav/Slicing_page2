import React from "react";
import calendar from "../assets/icon/kalender.png";
import clock from "../assets/icon/Frame 24.png";
import chat from "../assets/icon/chat_icon.png";
import mentor from "../assets/icon/peoples_red.png";
import book from "../assets/icon/buku_icon.png";
import close from "../assets/icon/close_html.png";


function ScheduleSection() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-700">
            Jadwal & <span className="text-blue-500">Program Kegiatan</span>
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Program terstruktur yang dirancang untuk mengoptimalkan pembelajaran dan pengembangan skill setiap Sabtu
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-8">
          <div className="flex flex-col gap-6">

            <div className="flex items-center justify-center gap-2 font-bold text-blue-600">
              <img src={calendar} alt="Calendar" className="w-6 h-6" />
              <span>Setiap Sabtu</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              <div className="bg-blue-50 rounded-xl h-24 p-4 border border-blue-200">
                <div className="flex items-center gap-3">
                  <img src={clock} alt="Morning" className="w-8 h-8 mt-1" />

                  <div>
                    <h3 className="text-blue-600 font-semibold text-sm">Sesi Pagi</h3>
                    <p className="text-gray-600 text-sm">09.00 – 12.00 WIB</p>
                    <p className="text-gray-500 text-sm mt-1">
                      Workshop, Career Talks, dan Extra Classes intensif
                    </p>
                  </div>
                </div>
              </div>


              <div className="bg-green-50 rounded-xl h-24 p-4 border border-green-200">
                <div className="flex items-start gap-3">
                  <img src={clock} alt="Afternoon" className="w-8 h-8 mt-3" />

                  <div>
                    <h3 className="text-green-600 font-semibold">Sesi Sore</h3>
                    <p className="text-gray-600 text-sm">16.00 – 19.00 WIB</p>
                    <p className="text-gray-500 text-sm mt-1">
                      Project Work, Mentoring, dan Collaboration Session
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">

          <div className="bg-yellow-300 p-5 rounded-xl shadow flex flex-col items-start">
            <img src={chat} alt="Career" className="w-8 h-8 mb-3" />
            <h4 className="font-bold text-gray-700">Career Talks</h4>
            <p className="text-sm text-gray-600 mt-2">Sesi sharing dari praktisi industri dan alumni sukses</p>
          </div>

          <div className="bg-green-300 p-5 rounded-xl shadow flex flex-col items-start">
            <img src={book} alt="Extra" className="w-8 h-8 mb-3" />
            <h4 className="font-bold text-gray-700">Extra Classes</h4>
            <p className="text-sm text-gray-600 mt-2">
              Kelas tambahan skill development dan workshop teknis
            </p>
          </div>

          <div className="bg-blue-300 p-5 rounded-xl shadow flex flex-col items-start">
            <img src={close} alt="Project" className="w-8 h-8 mb-3" />
            <h4 className="font-bold text-gray-700">Project Work</h4>
            <p className="text-sm text-gray-600 mt-2">
              Mengerjakan project nyata dengan bimbingan mentor
            </p>
          </div>

          <div className="bg-red-300 p-5 rounded-xl shadow flex flex-col items-start">
            <img src={mentor} alt="Mentoring" className="w-8 h-8 mb-3" />
            <h4 className="font-bold text-gray-700">Mentoring</h4>
            <p className="text-sm text-gray-600 mt-2">
              Sesi konsultasi personal dengan mentor berpengalaman
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ScheduleSection;
