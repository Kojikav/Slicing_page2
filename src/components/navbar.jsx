import { useState } from "react";
import RuangIcon from "../assets/icon/ruang_icon.png";
import ruang_ekspresi from "../assets/icon/ruang_ekspresi.png";
import hamburgermenu from "../assets/icon/menu-bar.png";

export default function Navbar({
  onHome,
  onAbout,
  onProgram,
  onProject,
  onTestimonials,
  onContact,
}) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 bg-white shadow-md z-50">
      <div className="mx-auto flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-2">
          <img src={RuangIcon} className="w-6" />
          <img src={ruang_ekspresi} alt="Ruang Ekspresi" className="w-13" />
        </div>
        <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
          <li onClick={onHome} className="hover:text-blue-600 cursor-pointer">Home</li>
          <li onClick={onAbout} className="hover:text-blue-600 cursor-pointer">About</li>
          <li onClick={onProgram} className="hover:text-blue-600 cursor-pointer">Program</li>
          <li onClick={onProject} className="hover:text-blue-600 cursor-pointer">Project</li>
          <li onClick={onTestimonials} className="hover:text-blue-600 cursor-pointer">Testimonials</li>
          <li onClick={onContact} className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>

        <button
          className="md:hidden block"
          onClick={() => setOpen(!open)}
        >
          <img src={hamburgermenu} className="w-7 cursor-pointer" />
        </button>

      </div>
      {open && (
        <div className="md:hidden bg-white shadow-md px-6 py-4">
          <ul className="flex flex-col gap-4 text-gray-600 font-medium">
            <li onClick={onHome} className="hover:text-blue-600 cursor-pointer">Home</li>
            <li onClick={onAbout} className="hover:text-blue-600 cursor-pointer">About</li>
            <li onClick={onProgram} className="hover:text-blue-600 cursor-pointer">Program</li>
            <li onClick={onProject} className="hover:text-blue-600 cursor-pointer">Project</li>
            <li onClick={onTestimonials} className="hover:text-blue-600 cursor-pointer">Testimonials</li>
            <li onClick={onContact} className="hover:text-blue-600 cursor-pointer">Contact</li>
          </ul>
        </div>
      )}
    </nav>
  );
}
