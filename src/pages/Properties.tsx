import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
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
    const params = new URLSearchParams();
    if (filters.operation !== 'Todos') params.append('operation', filters.operation);
    if (filters.type !== 'Todos') params.append('type', filters.type);
    if (filters.zone !== 'Todas') params.append('zone', filters.zone);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.bedrooms) params.append('bedrooms', filters.bedrooms);

    fetch(`/api/properties?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        setProperties(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching properties:', err);
        setLoading(false);
      });
  }, [filters]);

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Update URL params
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
        
        {/* Header */}
        <div className="mb-8" data-aos="fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">Catálogo de Propiedades</h1>
          <p className="text-gray-500">Encuentre la propiedad ideal para usted.</p>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-6" data-aos="fade-in">
          <button 
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="w-full bg-white border border-gray-200 py-3 px-4 flex items-center justify-center gap-2 text-primary font-semibold rounded-sm shadow-sm"
          >
            <SlidersHorizontal size={20} />
            {showMobileFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
          </button>
        </div>

        {/* Filters Bar */}
        <div className={`bg-white p-6 rounded-sm shadow-sm border border-gray-100 mb-10 transition-all ${showMobileFilters ? 'block' : 'hidden md:block'}`} data-aos="fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Operación</label>
              <select 
                className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary text-sm"
                value={filters.operation}
                onChange={(e) => handleFilterChange('operation', e.target.value)}
              >
                <option value="Todos">Todas</option>
                <option value="Venta">Venta</option>
                <option value="Alquiler">Alquiler</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo</label>
              <select 
                className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary text-sm"
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <option value="Todos">Todos</option>
                <option value="Casa">Casa</option>
                <option value="Departamento">Departamento</option>
                <option value="Oficina">Oficina</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Zona</label>
              <select 
                className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary text-sm"
                value={filters.zone}
                onChange={(e) => handleFilterChange('zone', e.target.value)}
              >
                <option value="Todas">Todas</option>
                <option value="Palermo">Palermo</option>
                <option value="Recoleta">Recoleta</option>
                <option value="Belgrano R">Belgrano R</option>
                <option value="Nordelta">Nordelta</option>
                <option value="San Telmo">San Telmo</option>
                <option value="Centro">Centro</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Precio Mín.</label>
              <input 
                type="number" 
                placeholder="Ej: 100000"
                className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary text-sm"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Precio Máx.</label>
              <input 
                type="number" 
                placeholder="Ej: 500000"
                className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary text-sm"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Habitaciones</label>
              <select 
                className="w-full border-b-2 border-gray-200 py-2 focus:border-secondary focus:outline-none bg-transparent text-primary text-sm"
                value={filters.bedrooms}
                onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
              >
                <option value="">Cualquiera</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </div>

          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property: any, index: number) => (
              <div key={property.id} data-aos="fade-up" data-aos-delay={(index % 3) * 100}>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-sm border border-gray-100 shadow-sm" data-aos="fade-in">
            <Search size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-primary mb-2">No se encontraron propiedades</h3>
            <p className="text-gray-500">Intente ajustar los filtros de búsqueda para ver más resultados.</p>
            <button 
              onClick={() => {
                setFilters({
                  operation: 'Todos', type: 'Todos', zone: 'Todas', minPrice: '', maxPrice: '', bedrooms: ''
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
