import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { HashLink } from "react-router-hash-link";
import { useLocation } from "react-router-dom";
import logo from '../assets/logo.png'
function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const handleScrollOffset = (el) => {
    const yOffset = -70; // Adjust this based on navbar height
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${isScrolled
          ? "bg-[var(--color-nav-fixed)] shadow-md"
          : "bg-transparent"
          }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4 py-3 md:py-4 font-poppins">
          {/* Logo */}
          <div className="flex items-center space-x-2 ">
            <a href="/">
              <img
                src={logo}
                alt="TH Highland Mist"
                className="h-10 w-auto md:h-12 cursor-pointer rounded-lg"
              />
            </a>
          </div>

          {/* Hamburger Icon - Mobile */}
          <button
            className="md:hidden focus:outline-none text-white"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>

          {/* Desktop Navbar */}
          <nav className="hidden md:flex gap-8 text-white text-lg tracking-wide">
            <HashLink smooth to="/#top" onClick={closeMenu} scroll={handleScrollOffset}>
              Home
            </HashLink>
            <HashLink smooth to="/aboutus" onClick={closeMenu} scroll={handleScrollOffset}>
              About Us
            </HashLink>
            <HashLink smooth to="/#accommodation" onClick={closeMenu} scroll={handleScrollOffset}>
              Accommodation
            </HashLink>
            <HashLink smooth to="/#gallery" onClick={closeMenu} scroll={handleScrollOffset}>
              Gallery
            </HashLink>
            <HashLink smooth to="/#contact" onClick={closeMenu} scroll={handleScrollOffset}>
              Contact Us
            </HashLink>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-[var(--color-primary)] flex flex-col pl-4 pt-28 items-start justify-start space-y-8 text-white text-2xl tracking-wide z-[99]">
          <HashLink smooth to="/#top" onClick={closeMenu} scroll={handleScrollOffset}>
            Home
          </HashLink>
          <HashLink smooth to="/aboutus" onClick={closeMenu} scroll={handleScrollOffset}>
            About Us
          </HashLink>
          <HashLink smooth to="/#accommodation" onClick={closeMenu} scroll={handleScrollOffset}>
            Accommodation
          </HashLink>
          <HashLink smooth to="/#gallery" onClick={closeMenu} scroll={handleScrollOffset}>
            Gallery
          </HashLink>
          <HashLink smooth to="/#contact" onClick={closeMenu} scroll={handleScrollOffset}>
            Contact Us
          </HashLink>
        </div>
      )}
    </>
  );
}

export default Header;
