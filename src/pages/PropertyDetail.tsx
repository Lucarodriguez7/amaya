import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Car,
  Heart,
  Share2,
  Phone,
  Mail,
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const maxThumbnails = 4;

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`/api/properties/${id}`)
      .then(res => res.json())
      .then(data => {
        setProperty(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching property:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 pt-20">
        <h2 className="text-2xl font-bold text-primary mb-4">Propiedad no encontrada</h2>
        <Link to="/propiedades" className="text-secondary hover:underline">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('es-AR').format(property.price);

  const nextImage = () =>
    setActiveImage((prev: number) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );

  const prevImage = () =>
    setActiveImage((prev: number) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );

  return (
    <>
      {/* MODAL GALERÍA */}
      {isGalleryOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="absolute top-6 right-6 text-white hover:opacity-70 transition"
          >
            <X size={32} />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-6 text-white hover:opacity-70 transition"
          >
            <ChevronLeft size={40} />
          </button>

          <img
            src={property.images[activeImage]}
            alt={property.title}
            className="max-w-[90%] max-h-[85%] object-contain"
            referrerPolicy="no-referrer"
          />

          <button
            onClick={nextImage}
            className="absolute right-6 text-white hover:opacity-70 transition"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}

      <div className="bg-gray-50 min-h-screen pt-24 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Back Button */}
          <div className="mb-6" data-aos="fade-in">
            <Link
              to="/propiedades"
              className="inline-flex items-center text-gray-500 hover:text-primary transition-colors font-medium text-sm uppercase tracking-wider"
            >
              <ArrowLeft size={16} className="mr-2" /> Volver a propiedades
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* CONTENIDO PRINCIPAL */}
            <div className="lg:col-span-2 space-y-8">

              {/* GALERÍA */}
              <div className="bg-white rounded-sm overflow-hidden shadow-sm border border-gray-100">
                <div
                  className="relative aspect-[16/9] overflow-hidden bg-gray-100 cursor-pointer"
                  onClick={() => setIsGalleryOpen(true)}
                >
                  <img
                    src={property.images[activeImage]}
                    alt={property.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />

                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-primary text-white text-xs font-semibold px-3 py-1 uppercase tracking-wider rounded-sm">
                      {property.operation}
                    </span>
                    <span className="bg-white/90 text-primary text-xs font-semibold px-3 py-1 uppercase tracking-wider rounded-sm backdrop-blur">
                      {property.type}
                    </span>
                  </div>
                </div>

                {/* MINIATURAS */}
                <div className="flex gap-2 p-4">
                  {property.images.slice(0, maxThumbnails).map((img: string, index: number) => {
                    const remaining = property.images.length - maxThumbnails;

                    if (index === maxThumbnails - 1 && remaining > 0) {
                      return (
                        <button
                          key={index}
                          onClick={() => setIsGalleryOpen(true)}
                          className="relative w-24 h-16 rounded-sm overflow-hidden"
                        >
                          <img
                            src={img}
                            className="w-full h-full object-cover blur-[2px]"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-bold text-lg">
                            +{remaining}
                          </div>
                        </button>
                      );
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => setActiveImage(index)}
                        className={`w-24 h-16 rounded-sm overflow-hidden border-2 transition ${
                          activeImage === index
                            ? 'border-secondary'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* INFO PROPIEDAD */}
              <div className="bg-white p-8 rounded-sm shadow-sm border border-gray-100">
                <h1 className="text-3xl font-bold text-primary mb-2">{property.title}</h1>

                <div className="flex items-center text-gray-500 mb-4">
                  <MapPin size={18} className="mr-2 text-secondary" />
                  {property.location.address}, {property.location.zone}, {property.location.city}
                </div>

                <div className="text-3xl font-bold text-primary mb-8">
                  {property.currency} {formattedPrice}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y py-8 mb-8">
                  <Feature icon={<BedDouble />} label="Habitaciones" value={property.features.bedrooms} />
                  <Feature icon={<Bath />} label="Baños" value={property.features.bathrooms} />
                  <Feature icon={<Maximize />} label="Metros (m²)" value={property.features.area} />
                  <Feature icon={<Car />} label="Cocheras" value={property.features.parking} />
                </div>

                <h3 className="text-xl font-bold mb-4">Descripción</h3>
                <p className="text-gray-600 whitespace-pre-line">{property.description}</p>
              </div>
            </div>

            {/* SIDEBAR */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <button className="flex-1 border py-3 rounded-sm flex justify-center gap-2">
                  <Heart /> Favorito
                </button>
                <button className="flex-1 border py-3 rounded-sm flex justify-center gap-2">
                  <Share2 /> Compartir
                </button>
              </div>

             <div className="bg-white p-6 rounded-sm shadow-sm border sticky top-28">
  <h3 className="text-xl font-bold mb-6">Consultar por esta propiedad</h3>

  <a
    href={`https://wa.me/5493329615375?text=${encodeURIComponent(
      `Hola, estoy interesado/a en la propiedad "${property.title}". ¿Podrían brindarme más información?`
    )}`}
    target="_blank"
    rel="noopener noreferrer"
    className="w-full bg-[#25D366] text-white py-3 rounded-sm flex justify-center items-center gap-2 mb-3 font-semibold hover:opacity-90 transition"
  >
    <Phone />
    WhatsApp
  </a>
</div>

                <a
                  href="mailto:contacto@inmobiliariaamaya.com"
                  className="w-full border py-3 rounded-sm flex justify-center gap-2"
                >
                  <Mail /> Email
                </a>
              </div>
            </div>

          </div>
        </div>
    </>
  );
}

function Feature({ icon, label, value }: any) {
  return (
    <div className="flex flex-col items-center bg-gray-50 p-4 rounded-sm">
      <div className="text-secondary mb-2">{icon}</div>
      <span className="text-xl font-bold">{value}</span>
      <span className="text-xs uppercase tracking-wider text-gray-500 mt-1">{label}</span>
    </div>
  );
}