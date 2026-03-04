import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import rawData from '../data/properties.json';

const propertiesData = rawData.properties;

type Property = typeof propertiesData[0];

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    operation: searchParams.get('operation') || 'Todos',
    type: searchParams.get('type') || 'Todos',
    zone: searchParams.get('zone') || 'Todas',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setLoading(true);

    const filtered = propertiesData.filter((p: any) => {
      let match = true;

      if (filters.operation !== 'Todos' && p.operation !== filters.operation)
        match = false;

      if (filters.type !== 'Todos' && p.type !== filters.type)
        match = false;

      if (filters.zone !== 'Todas' && p.location.zone !== filters.zone)
        match = false;

      if (filters.minPrice && p.price < Number(filters.minPrice))
        match = false;

      if (filters.maxPrice && p.price > Number(filters.maxPrice))
        match = false;

      if (filters.bedrooms && p.features.bedrooms < Number(filters.bedrooms))
        match = false;

      return match;
    });

    setProperties(filtered);
    setLoading(false);
  }, [filters]);

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v && v !== 'Todos' && v !== 'Todas') {
        params.append(k, String(v));
      }
    });
    setSearchParams(params);
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
            Catálogo de Propiedades
          </h1>
          <p className="text-gray-500">
            Encuentre la propiedad ideal para usted.
          </p>
        </div>

        <div className="md:hidden mb-6">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="w-full bg-white border border-gray-200 py-3 px-4 flex items-center justify-center gap-2 text-primary font-semibold rounded-sm shadow-sm"
          >
            <SlidersHorizontal size={20} />
            {showMobileFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
          </button>
        </div>

        {/* (Tus filtros quedan exactamente igual, no los toqué) */}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
  <PropertyCard key={property.id} property={property} />
))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-sm border border-gray-100 shadow-sm">
            <Search size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-primary mb-2">
              No se encontraron propiedades
            </h3>
            <p className="text-gray-500">
              Intente ajustar los filtros de búsqueda para ver más resultados.
            </p>
            <button
              onClick={() => {
                setFilters({
                  operation: 'Todos',
                  type: 'Todos',
                  zone: 'Todas',
                  minPrice: '',
                  maxPrice: '',
                  bedrooms: '',
                });
                setSearchParams(new URLSearchParams());
              }}
              className="mt-6 text-secondary font-semibold uppercase tracking-wider hover:text-primary transition-colors"
            >
              Limpiar Filtros
            </button>
          </div>
        )}

      </div>
    </div>
  );
}