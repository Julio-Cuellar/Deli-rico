import { FaWhatsapp, FaFacebook, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Sección principal del footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Columna 1: Logo y descripción */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/logo.png" 
                alt="Deli Rico" 
                className="h-16 w-16 object-contain bg-white rounded-full p-2"
              />
              <div>
                <h3 className="text-2xl font-serif font-bold text-primary">Deli Rico</h3>
                <p className="text-sm text-gray-400 italic">Endulza tu día</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pasteles caseros elaborados con amor y los mejores ingredientes 
              para hacer de tus celebraciones momentos inolvidables.
            </p>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-primary transition">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/productos" className="text-gray-400 hover:text-primary transition">
                  Nuestros Productos
                </a>
              </li>
              <li>
                <a href="/galeria" className="text-gray-400 hover:text-primary transition">
                  Galería
                </a>
              </li>
              <li>
                <a href="/nosotros" className="text-gray-400 hover:text-primary transition">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="/contacto" className="text-gray-400 hover:text-primary transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Contáctanos</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  Puebla, Puebla, México
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-primary flex-shrink-0" />
                <a href="tel:+5212221234567" className="text-gray-400 text-sm hover:text-primary transition">
                  (222) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-primary flex-shrink-0" />
                <a href="https://wa.me/5212221234567" className="text-gray-400 text-sm hover:text-primary transition">
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-primary flex-shrink-0" />
                <a href="mailto:contacto@delirico.com" className="text-gray-400 text-sm hover:text-primary transition">
                  contacto@delirico.com
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: Horarios y redes */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Horarios</h4>
            <div className="flex items-start gap-3 mb-6">
              <FaClock className="text-primary mt-1 flex-shrink-0" />
              <div className="text-gray-400 text-sm">
                <p>Lunes a Viernes: 9:00 AM - 7:00 PM</p>
                <p>Sábados: 9:00 AM - 6:00 PM</p>
                <p>Domingos: 10:00 AM - 3:00 PM</p>
              </div>
            </div>

            <h4 className="text-lg font-bold mb-4 text-white">Síguenos</h4>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-primary transition transform hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-primary transition transform hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a 
                href="https://wa.me/5212221234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-green-500 transition transform hover:scale-110"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-xl" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Barra inferior de copyright */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Deli Rico - Pasteles Caseros. Todos los derechos reservados.
            </p>
            <p className="text-gray-500 text-xs">
              Hecho con ❤️ en Puebla, México
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
