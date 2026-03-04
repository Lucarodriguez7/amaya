import { Router } from 'express';
import { getProperties, getPropertyById, getFeaturedProperties } from '../controllers/properties.ts';

const router = Router();

router.get('/', getProperties);
router.get('/featured', getFeaturedProperties);
router.get('/:id', getPropertyById);

export default router;
