import fs from 'fs';
import path from 'path';

export interface Property {
  id: string;
  title: string;
  type: string;
  operation: string;
  price: number;
  currency: string;
  location: {
    address: string;
    zone: string;
    city: string;
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    area: number;
    parking: number;
  };
  images: string[];
  description: string;
  featured: boolean;
}

interface PropertyFilters {
  operation?: string;
  type?: string;
  zone?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
}

class PropertyService {
  private properties: Property[];

  constructor() {
    const dataPath = path.join(process.cwd(), 'server/data/properties.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    this.properties = JSON.parse(rawData).properties;
  }

  getProperties(filters: PropertyFilters): Property[] {
    return this.properties.filter(p => {
      let match = true;
      if (filters.operation && filters.operation !== 'Todos' && p.operation !== filters.operation) match = false;
      if (filters.type && filters.type !== 'Todos' && p.type !== filters.type) match = false;
      if (filters.zone && filters.zone !== 'Todas' && p.location.zone !== filters.zone) match = false;
      if (filters.minPrice && p.price < filters.minPrice) match = false;
      if (filters.maxPrice && p.price > filters.maxPrice) match = false;
      if (filters.bedrooms && p.features.bedrooms < filters.bedrooms) match = false;
      return match;
    });
  }

  getFeaturedProperties(): Property[] {
    return this.properties.filter(p => p.featured);
  }

  getPropertyById(id: string): Property | undefined {
    return this.properties.find(p => p.id === id);
  }
}

export const propertyService = new PropertyService();
