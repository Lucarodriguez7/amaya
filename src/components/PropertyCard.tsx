import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Maximize } from 'lucide-react';
import { FC } from 'react';

export interface Property {
  id: string;
  title: string;
  type: string;
  operation: string;
  price: number;
  currency: string;
  location: {
    zone: string;
    city: string;
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    area: number;
  };
  images: string[];
  description?: string;
  featured?: boolean;
}

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: FC<PropertyCardProps> = ({ property }) => {
  const formattedPrice = new Intl.NumberFormat('es-AR').format(property.price);

  const imageSrc =
    property.images?.length > 0
      ? property.images[0]
      : 'https://via.placeholder.com/800x600?text=Sin+Imagen';

  return (
    <Link to={`/propiedades/${property.id}`} className="group block">
      <div className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
        
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={imageSrc}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
          />

          <div className="absolute top-4 left-4 flex gap-2">
            <span className="bg-primary text-white text-xs font-semibold px-3 py-1 uppercase tracking-wider rounded-sm">
              {property.operation}
            </span>
            <span className="bg-white/90 text-primary text-xs font-semibold px-3 py-1 uppercase tracking-wider rounded-sm backdrop-blur-sm">
              {property.type}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-white font-bold text-xl tracking-tight">
              {property.currency} {formattedPrice}
            </p>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-lg font-semibold text-primary mb-2 line-clamp-1 group-hover:text-secondary transition-colors">
            {property.title}
          </h3>

          <div className="flex items-center text-gray-500 text-sm mb-4">
            <MapPin size={16} className="mr-1 shrink-0" />
            <span className="truncate">
              {property.location.zone}, {property.location.city}
            </span>
          </div>

          <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between text-gray-600 text-sm">
            <div className="flex items-center gap-1.5">
              <BedDouble size={18} className="text-gray-400" />
              <span>{property.features.bedrooms}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Bath size={18} className="text-gray-400" />
              <span>{property.features.bathrooms}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Maximize size={18} className="text-gray-400" />
              <span>{property.features.area} m²</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;