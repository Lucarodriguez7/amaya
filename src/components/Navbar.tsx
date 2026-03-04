import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Propiedades', path: '/propiedades' },
    { name: 'Tasaciones', path: '/tasaciones' },
    { name: 'Contacto', path: '/contacto' },
  ];

  const navbarClasses = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled || !isHome || isMobileMenuOpen
      ? 'bg-primary text-white shadow-md py-4'
      : 'bg-transparent text-white py-6'
  }`;

  return (
    <nav className={navbarClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center">
            <img
              src="https://imgur.com/STrY8Gc.jpg"
              alt="Inmobiliaria Amaya"
              className="h-10 md:h-12 object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm uppercase tracking-widest hover:text-secondary transition-colors ${
                  location.pathname === link.path ? 'text-secondary font-semibold' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/tasaciones"
              className="border border-secondary text-secondary hover:bg-secondary hover:text-primary px-5 py-2 rounded-sm text-sm uppercase tracking-widest transition-all"
            >
              Valorar Propiedad
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-secondary focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-primary text-white transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen border-t border-white/10' : 'max-h-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block px-3 py-4 text-base uppercase tracking-widest border-b border-white/5 ${
                location.pathname === link.path ? 'text-secondary' : 'hover:text-secondary'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-6 pb-2">
            <Link
              to="/tasaciones"
              className="block w-full text-center bg-secondary text-primary font-medium px-5 py-3 rounded-sm uppercase tracking-widest"
            >
              Valorar Propiedad
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}