import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShieldCheck, UserCheck, Scale, TrendingUp, Star, Home as HomeIcon, Building, Briefcase, Key } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import rawData from '../data/properties.json';

export default function Home() {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const navigate = useNavigate();

  // Search state
  const [searchParams, setSearchParams] = useState({
    operation: 'Todos',
    type: 'Todos',
    zone: 'Todas',
  });

useEffect(() => {
  const featured = rawData.properties.filter(
    (property: any) => property.featured
  );

  setFeaturedProperties(featured);
}, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchParams.operation !== 'Todos') params.append('operation', searchParams.operation);
    if (searchParams.type !== 'Todos') params.append('type', searchParams.type);
    if (searchParams.zone !== 'Todas') params.append('zone', searchParams.zone);
    navigate(`/propiedades?${params.toString()}`);
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Luxury Real Estate" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20" data-aos="fade-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Encontrá tu próxima <br className="hidden md:block" /> propiedad
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Inmobiliaria Amaya, especialistas en venta y alquiler de propiedades premium.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/propiedades" 
              className="bg-secondary hover:bg-secondary-hover text-primary font-semibold px-8 py-4 rounded-sm uppercase tracking-widest transition-all"
            >
              Ver Propiedades
            </Link>
            <Link 
              to="/tasaciones" 
              className="bg-transparent border border-white hover:bg-white hover:text-primary text-white font-semibold px-8 py-4 rounded-sm uppercase tracking-widest transition-all"
            >
              Valorar mi propiedad
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Buscador Inteligente - Premium Glass */}
<section 
  className="relative z-20 -mt-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
  data-aos="fade-up"
  data-aos-delay="200"
>
  <div className="bg-black/40 backdrop-blur-xl p-6 md:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.45)] rounded-2xl border border-white/10 transition-all duration-500 hover:shadow-[0_35px_100px_rgba(0,0,0,0.65)]">

    <form 
      onSubmit={handleSearch} 
      className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end"
    >

      {/* Operación */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-white/60 uppercase tracking-[0.2em]">
          Operación
        </label>
        <select 
          className="w-full border-b border-white/20 py-3 bg-transparent text-white focus:border-white focus:outline-none transition-all duration-300 hover:border-white/40"
          value={searchParams.operation}
          onChange={(e) => setSearchParams({...searchParams, operation: e.target.value})}
        >
          <option className="text-black" value="Todos">Comprar / Alquilar</option>
          <option className="text-black" value="Venta">Venta</option>
          <option className="text-black" value="Alquiler">Alquiler</option>
        </select>
      </div>

      {/* Tipo */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-white/60 uppercase tracking-[0.2em]">
          Tipo
        </label>
        <select 
          className="w-full border-b border-white/20 py-3 bg-transparent text-white focus:border-white focus:outline-none transition-all duration-300 hover:border-white/40"
          value={searchParams.type}
          onChange={(e) => setSearchParams({...searchParams, type: e.target.value})}
        >
          <option className="text-black" value="Todos">Todos</option>
          <option className="text-black" value="Casa">Casa</option>
          <option className="text-black" value="Departamento">Departamento</option>
          <option className="text-black" value="Oficina">Oficina</option>
          <option className="text-black" value="Lote">Lote</option>
        </select>
      </div>

      {/* Zona - Córdoba */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-white/60 uppercase tracking-[0.2em]">
          Zona
        </label>
        <select 
          className="w-full border-b border-white/20 py-3 bg-transparent text-white focus:border-white focus:outline-none transition-all duration-300 hover:border-white/40"
          value={searchParams.zone}
          onChange={(e) => setSearchParams({...searchParams, zone: e.target.value})}
        >
          <option className="text-black" value="Todas">Todas las zonas</option>
          <option className="text-black" value="Las Acacias">Las Acacias</option>
          <option className="text-black" value="Nueva Córdoba">Nueva Córdoba</option>
          <option className="text-black" value="Cerro de las Rosas">Cerro de las Rosas</option>
          <option className="text-black" value="Villa Belgrano">Villa Belgrano</option>
          <option className="text-black" value="General Paz">General Paz</option>
          <option className="text-black" value="Alta Córdoba">Alta Córdoba</option>
          <option className="text-black" value="Manantiales">Manantiales</option>
        </select>
      </div>

      {/* Botón */}
      <button 
        type="submit" 
        className="bg-white text-black py-3 px-8 rounded-full flex items-center justify-center gap-2 uppercase tracking-[0.25em] text-xs font-bold transition-all duration-300 hover:bg-gray-200 hover:shadow-xl hover:-translate-y-1 mt-4 md:mt-0"
      >
        <Search size={18} />
        Buscar
      </button>

    </form>
  </div>
</section>

      {/* 3. Propiedades Destacadas */}
<section className="py-24 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Header */}
    <div className="text-center mb-16" data-aos="fade-up">
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
        Propiedades Destacadas
      </h2>
      <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
      <p className="text-gray-500 max-w-2xl mx-auto">
        Descubra nuestra selección exclusiva de inmuebles premium, elegidos por su diseño, ubicación y calidad constructiva.
      </p>
    </div>

    {/* MOBILE — Swiper */}
    <div className="md:hidden" data-aos="fade-up">
      <Swiper
        modules={[Pagination]}
        spaceBetween={20}
        slidesPerView={1.15}
        pagination={{ clickable: true }}
        className="pb-12"
      >
        {featuredProperties.map((property: any) => (
          <SwiperSlide key={property.id}>
            <PropertyCard property={property} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

    {/* DESKTOP — Grid */}
    <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-8">
      {featuredProperties.map((property: any, index: number) => (
        <div key={property.id} data-aos="fade-up" data-aos-delay={index * 100}>
          <PropertyCard property={property} />
        </div>
      ))}
    </div>

    {/* CTA */}
    <div className="text-center mt-16" data-aos="fade-up">
      <Link
        to="/propiedades"
        className="inline-block border border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-4 rounded-sm uppercase tracking-widest transition-all"
      >
        Ver todas las propiedades
      </Link>
    </div>

  </div>
</section>
      {/* 4. Propuesta de Valor */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Por qué elegirnos</h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <ShieldCheck size={40} />, title: 'Experiencia en el mercado', desc: 'Más de 20 años liderando el sector inmobiliario premium.' },
              { icon: <UserCheck size={40} />, title: 'Asesoría personalizada', desc: 'Acompañamiento integral en cada etapa de la operación.' },
              { icon: <Scale size={40} />, title: 'Gestión legal completa', desc: 'Equipo de abogados especializados para su tranquilidad.' },
              { icon: <TrendingUp size={40} />, title: 'Marketing profesional', desc: 'Estrategias innovadoras para destacar su propiedad.' }
            ].map((item, index) => (
              <div key={index} className="text-center group" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-primary">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sección de Confianza */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
            {[
              { number: '+20', label: 'Años de Experiencia' },
              { number: '1.5k', label: 'Propiedades Vendidas' },
              { number: '98%', label: 'Clientes Satisfechos' },
              { number: '15', label: 'Premios de la Industria' }
            ].map((stat, index) => (
              <div key={index} className="py-8 md:py-0" data-aos="zoom-in" data-aos-delay={index * 100}>
                <div className="text-5xl font-bold text-secondary mb-2">{stat.number}</div>
                <div className="text-sm uppercase tracking-widest text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Servicios */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Nuestros Servicios</h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: <HomeIcon size={32} />, title: 'Venta y Alquiler', desc: 'Comercialización de propiedades exclusivas con alcance internacional.' },
              { icon: <Building size={32} />, title: 'Tasaciones', desc: 'Valoración precisa basada en análisis de mercado actualizados.' },
              { icon: <Briefcase size={32} />, title: 'Inversiones', desc: 'Asesoramiento estratégico para maximizar la rentabilidad de su capital.' },
              { icon: <Key size={32} />, title: 'Administración', desc: 'Gestión integral de alquileres para propietarios exigentes.' }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-gray-100 flex gap-6 hover:shadow-md transition-shadow" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="text-secondary shrink-0 mt-1">{service.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-primary">{service.title}</h3>
                  <p className="text-gray-500 mb-4">{service.desc}</p>
                  <Link to="/contacto" className="text-sm font-semibold uppercase tracking-wider text-primary hover:text-secondary flex items-center gap-1">
                    Saber más <span className="text-lg leading-none">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Proceso de Trabajo */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Nuestro Método</h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
            {[
              { step: '01', title: 'Análisis', desc: 'Evaluación exhaustiva de la propiedad y el mercado.' },
              { step: '02', title: 'Estrategia', desc: 'Diseño de un plan de comercialización a medida.' },
              { step: '03', title: 'Promoción', desc: 'Difusión en canales premium y red de contactos.' },
              { step: '04', title: 'Cierre', desc: 'Negociación y gestión legal hasta la firma.' }
            ].map((item, index) => (
              <div key={index} className="relative z-10 bg-white pt-8 px-4 text-center" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="w-16 h-16 mx-auto bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mb-6 border-4 border-white shadow-sm">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-primary">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Potente */}
      <section className="py-24 bg-primary text-center px-4">
        <div className="max-w-3xl mx-auto" data-aos="zoom-in">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            ¿Querés vender tu propiedad al mejor precio?
          </h2>
          <p className="text-gray-300 mb-10 text-lg">
            Confiá en los expertos. Te ofrecemos una tasación profesional sin cargo y un plan de marketing exclusivo.
          </p>
          <Link 
            to="/tasaciones" 
            className="inline-block bg-secondary hover:bg-secondary-hover text-primary font-bold px-10 py-5 rounded-sm uppercase tracking-widest text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            👉 Agenda una asesoría gratuita
          </Link>
        </div>
      </section>
    </div>
  );
}
