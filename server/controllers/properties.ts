import { Request, Response } from 'express';
import { propertyService } from '../services/properties.ts';

export const getProperties = (req: Request, res: Response) => {
  try {
    const filters = {
      operation: req.query.operation as string,
      type: req.query.type as string,
      zone: req.query.zone as string,
      minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
      bedrooms: req.query.bedrooms ? Number(req.query.bedrooms) : undefined,
    };

    const properties = propertyService.getProperties(filters);
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching properties' });
  }
};

export const getFeaturedProperties = (req: Request, res: Response) => {
  try {
    const properties = propertyService.getFeaturedProperties();
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching featured properties' });
  }
};

export const getPropertyById = (req: Request, res: Response) => {
  try {
    const property = propertyService.getPropertyById(req.params.id);
    if (property) {
      res.json(property);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching property' });
  }
};
