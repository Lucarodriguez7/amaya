import React, { useState, useEffect } from 'react';
import { Calculator, CheckCircle2, Clock, TrendingUp } from 'lucide-react';

export default function Appraisals() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: 'Departamento',
    address: '',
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
    <div className="bg-white min-h-screen pt-24 pb-16">
      
      {/* Hero Section */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Tasaciones" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Conozca el valor real de su propiedad</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Tasaciones profesionales, precisas y sin cargo. Descubra el potencial de su inmueble en el mercado actual.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Info Section */}
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold text-primary mb-6">¿Por qué tasar con nosotros?</h2>
            <div className="w-16 h-1 bg-secondary mb-8"></div>
            
            <p className="text-gray-600 mb-10 leading-relaxed text-lg">
              Una tasación correcta es el primer paso para una operación exitosa. Nuestro equipo de expertos analiza múltiples variables para determinar el valor óptimo de comercialización.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Calculator size={32} />, title: 'Análisis Comparativo', desc: 'Evaluamos propiedades similares en su zona para establecer un precio competitivo.' },
                { icon: <TrendingUp size={32} />, title: 'Conocimiento del Mercado', desc: 'Monitoreamos constantemente las tendencias y fluctuaciones del sector inmobiliario.' },
                { icon: <Clock size={32} />, title: 'Respuesta Rápida', desc: 'Entregamos el informe de tasación en un plazo máximo de 48 horas hábiles.' },
                { icon: <CheckCircle2 size={32} />, title: 'Sin Compromiso', desc: 'Nuestra valoración inicial es totalmente gratuita y confidencial.' }
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="text-secondary shrink-0 mt-1">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                    <p className="text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-gray-50 p-8 md:p-10 rounded-sm shadow-sm border border-gray-100" data-aos="fade-left">
            <h3 className="text-2xl font-bold text-primary mb-6">Solicitar Tasación</h3>
            
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-2xl font-bold text-primary mb-4">¡Solicitud enviada!</h4>
                <p className="text-gray-600 mb-8">
                  Nos pondremos en contacto a la brevedad para coordinar la visita a su propiedad.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="bg-primary hover:bg-gray-900 text-white font-semibold py-3 px-8 rounded-sm uppercase tracking-widest transition-colors"
                >
                  Enviar otra solicitud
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
                      className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Teléfono *</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email *</label>
                  <input 
                    type="email" 
                    required
                    className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo de Propiedad *</label>
                    <select 
                      className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary"
                      value={formData.propertyType}
                      onChange={e => setFormData({...formData, propertyType: e.target.value})}
                    >
                      <option value="Casa">Casa</option>
                      <option value="Departamento">Departamento</option>
                      <option value="Oficina">Oficina</option>
                      <option value="Terreno">Terreno</option>
                      <option value="Local">Local Comercial</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Dirección / Zona *</label>
                    <input 
                      type="text" 
                      required
                      className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary"
                      value={formData.address}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Comentarios adicionales</label>
                  <textarea 
                    className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary resize-none h-24"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-secondary hover:bg-secondary-hover text-primary font-bold py-4 rounded-sm uppercase tracking-widest transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 mt-4"
                >
                  Solicitar Tasación Gratuita
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
