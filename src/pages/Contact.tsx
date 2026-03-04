import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Contacto</h1>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Estamos a su disposición para asesorarlo. Contáctenos y un especialista se comunicará con usted a la brevedad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8" data-aos="fade-right">
            
            <div className="bg-white p-8 rounded-sm shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-primary mb-6 uppercase tracking-wider">Información</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Oficina Central</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      Av. del Libertador 1234, Piso 5<br />
                      C1001ABQ, Buenos Aires<br />
                      Argentina
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Teléfonos</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      +54 9 11 1234-5678 (WhatsApp)<br />
                      +54 11 4321-8765 (Fijo)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Email</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      contacto@inmobiliariaamaya.com<br />
                      ventas@inmobiliariaamaya.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Horarios</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      Lunes a Viernes: 9:00 a 18:00 hs<br />
                      Sábados: 10:00 a 13:00 hs
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-primary text-white p-8 rounded-sm shadow-sm text-center">
              <h3 className="text-xl font-bold mb-4">¿Atención inmediata?</h3>
              <p className="text-gray-300 mb-6 text-sm">
                Escríbanos por WhatsApp y reciba atención personalizada al instante.
              </p>
              <a 
                href="https://wa.me/1234567890" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 rounded-sm flex items-center justify-center gap-2 transition-colors uppercase tracking-widest text-sm"
              >
                <Phone size={18} /> Iniciar Chat
              </a>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2" data-aos="fade-left">
            <div className="bg-white p-8 md:p-10 rounded-sm shadow-sm border border-gray-100 h-full">
              <h3 className="text-2xl font-bold text-primary mb-8">Envíenos su mensaje</h3>
              
              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={48} />
                  </div>
                  <h4 className="text-3xl font-bold text-primary mb-4">¡Mensaje enviado!</h4>
                  <p className="text-gray-600 mb-8 text-lg">
                    Gracias por contactarnos. Un asesor se comunicará con usted a la brevedad.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="bg-primary hover:bg-gray-900 text-white font-semibold py-3 px-8 rounded-sm uppercase tracking-widest transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Nombre completo *</label>
                      <input 
                        type="text" 
                        required
                        className="w-full border-b-2 border-gray-200 py-3 focus:border-secondary focus:outline-none bg-transparent text-primary"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email *</label>
                      <input 
                        type="email" 
                        required
                        className="w-full border-b-2 border-gray-200 py-3 focus:border-secondary focus:outline-none bg-transparent text-primary"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Teléfono *</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full border-b-2 border-gray-200 py-3 focus:border-secondary focus:outline-none bg-transparent text-primary"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Asunto</label>
                      <select 
                        className="w-full border-b-2 border-gray-200 py-3 focus:border-secondary focus:outline-none bg-transparent text-primary"
                        value={formData.subject}
                        onChange={e => setFormData({...formData, subject: e.target.value})}
                      >
                        <option value="">Seleccione un asunto</option>
                        <option value="Comprar propiedad">Comprar propiedad</option>
                        <option value="Vender propiedad">Vender propiedad</option>
                        <option value="Alquilar propiedad">Alquilar propiedad</option>
                        <option value="Tasación">Tasación</option>
                        <option value="Otro">Otro</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Mensaje *</label>
                    <textarea 
                      required
                      className="w-full border-b-2 border-gray-200 py-3 focus:border-secondary focus:outline-none bg-transparent text-primary resize-none h-32"
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-gray-900 text-white font-bold py-4 rounded-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    <Send size={18} /> Enviar Mensaje
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Map */}
        <div className="mt-16 bg-white p-2 rounded-sm shadow-sm border border-gray-100" data-aos="fade-up">
          <div className="aspect-[21/9] w-full bg-gray-200 rounded-sm overflow-hidden relative">
            {/* Placeholder for Google Maps */}
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center text-gray-400">
                <MapPin size={48} className="mx-auto mb-2" />
                <p className="font-semibold uppercase tracking-widest">Mapa Interactivo</p>
                <p className="text-sm">Av. del Libertador 1234, Buenos Aires</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
