import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/logo.png" 
              alt="Deli Rico Logo" 
              className="h-16 w-16 object-contain group-hover:scale-110 transition-transform"
            />
            <div className="flex flex-col">
              <span className="text-2xl md:text-3xl font-serif text-primary font-bold leading-tight">
                Deli Rico
              </span>
              <span className="text-xs md:text-sm text-gray-600 italic">
                Endulza tu día
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8">
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary transition font-medium">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/productos" className="text-gray-700 hover:text-primary transition font-medium">
                Productos
              </Link>
            </li>
            <li>
              <Link to="/galeria" className="text-gray-700 hover:text-primary transition font-medium">
                Galería
              </Link>
            </li>
            <li>
              <Link to="/nosotros" className="text-gray-700 hover:text-primary transition font-medium">
                Nosotros
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="text-gray-700 hover:text-primary transition font-medium">
                Contacto
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl text-gray-700 hover:text-primary transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <ul className="md:hidden mt-4 space-y-4 pb-4 border-t border-gray-200 pt-4">
            <li>
              <Link 
                to="/" 
                className="block text-gray-700 hover:text-primary transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                🏠 Inicio
              </Link>
            </li>
            <li>
              <Link 
                to="/productos" 
                className="block text-gray-700 hover:text-primary transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                🎂 Productos
              </Link>
            </li>
            <li>
              <Link 
                to="/galeria" 
                className="block text-gray-700 hover:text-primary transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                📸 Galería
              </Link>
            </li>
            <li>
              <Link 
                to="/nosotros" 
                className="block text-gray-700 hover:text-primary transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                👥 Nosotros
              </Link>
            </li>
            <li>
              <Link 
                to="/contacto" 
                className="block text-gray-700 hover:text-primary transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                📱 Contacto
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
