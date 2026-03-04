import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold tracking-wider uppercase inline-block">
              <span className="text-secondary">Inmobiliaria</span> Amaya
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mt-4">
              Servicio inmobiliario profesional y personalizado. Especialistas en compra, venta y alquiler de propiedades.
            </p>
            <div className="flex space-x-4 pt-2">
              <a 
                href="https://instagram.com/inmobiliaria.jmamaya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-secondary transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider">Enlaces</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/propiedades" className="hover:text-secondary transition-colors">Propiedades en Venta</Link></li>
              <li><Link to="/propiedades?operation=Alquiler" className="hover:text-secondary transition-colors">Propiedades en Alquiler</Link></li>
              <li><Link to="/tasaciones" className="hover:text-secondary transition-colors">Tasaciones</Link></li>
              <li><Link to="/contacto" className="hover:text-secondary transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider">Contacto</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                <span>Colg 1116, Tomo III, Folio 104<br/>Buenos Aires, Argentina</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-secondary shrink-0" />
                <a 
                  href="https://wa.me/5493329615375" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  +54 9 3329 61 5375
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-secondary shrink-0" />
                <a 
                  href="mailto:inmobiliariajmamaya@icloud.com"
                  className="hover:text-secondary transition-colors"
                >
                  inmobiliariajmamaya@icloud.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider">Horarios</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Lunes - Viernes</span>
                <span>9:00 - 18:00</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Sábados</span>
                <span>10:00 - 13:00</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Domingos</span>
                <span>Cerrado</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Inmobiliaria Amaya. Todos los derechos reservados.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Términos y Condiciones</Link>
            <Link to="#" className="hover:text-white transition-colors">Políticas de Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}