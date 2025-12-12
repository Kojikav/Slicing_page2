import logo from "../assets/icon/footer/umbrella_corp.png";
import locationicon from "../assets/icon/footer/location.png";
import emailicon from "../assets/icon/footer/email.png";
import phoneicon from "../assets/icon/footer/call.png";
import ruangIcon from "../assets/icon/footer/ruang_ekspresi.png";


export default function Footer() {
  return (
    <footer className="w-full bg-slate-800 text-white pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Ruang Ekspresi" className="h-10" />
            <img src={ruangIcon} alt="Ruang Ekspresi Icon" className="w-10" />
          </div>

          <p className="text-sm leading-relaxed opacity-90 max-w-s">
            Wadah kreatif dan kompetitif untuk mahasiswa yang ingin mengembangkan
            potensi melalui ideation, creation, collaboration, dan guidance.
          </p>

          <div className="mt-4 text-sm opacity-90 leading-relaxed space-y-3">

            <div className="flex items-start gap-3">
              <img src={locationicon} alt="Location" className="w-5 h-5 mt-1" />
              <div>
                <p>Jl. Ringroad Selatan,kragilan, Tamanan, Kec.</p>
                <p>Banguntapan, Bantul, Daerah Istimewa Yogyakarta 55191</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-5 h-5"><img src={emailicon} alt="Email" /></div> 
              <p>ruang_ekspresi@webmail.uad.ac.id</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-5 h-5"><img src={phoneicon} alt="Phone" /></div> 
              <p>(0274) 511830</p>
            </div>

          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-lg">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li className="hover:opacity-100 cursor-pointer">Home</li>
            <li className="hover:opacity-100 cursor-pointer">About</li>
            <li className="hover:opacity-100 cursor-pointer">Programs</li>
            <li className="hover:opacity-100 cursor-pointer">Projects</li>
            <li className="hover:opacity-100 cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-lg">Programs</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li className="hover:opacity-100 cursor-pointer">Career Talks</li>
            <li className="hover:opacity-100 cursor-pointer">Entre Courses</li>
            <li className="hover:opacity-100 cursor-pointer">Project Work</li>
            <li className="hover:opacity-100 cursor-pointer">Mentoring</li>
          </ul>
        </div>

      </div>

    <div className="mt-10 pt-6 border-t-8 border-white/50 text-center text-xs opacity-80">
       © 2025 Ruang Ekspresi | All Rights Reserved
    </div>
    </footer>
  );
}
