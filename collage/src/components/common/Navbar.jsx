import { NavLink } from "react-router-dom";
import { FaGithub, FaFacebook, FaLinkedin } from "react-icons/fa";

const links = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Departments", path: "/departments" },
  { name: "Admissions", path: "/admissions" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  return (
    <header className="bg-blue-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        {/* Logo */}
        <h1 className="font-bold text-xl">Krishna</h1>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-orange-400 font-medium"
                  : "hover:text-orange-300"
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Divider */}
          <span className="mx-2 h-5 w-px bg-white/30"></span>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-lg">
            <a
              href="https://github.com/krishnamajhitech"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            
        <a
              href="https://www.linkedin.com/in/krishna-majhi-37a4563a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
