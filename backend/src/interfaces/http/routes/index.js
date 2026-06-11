import { Router } from 'express';
import { authRoutes } from './authRoutes.js';
import { inspectionRoutes } from './inspectionRoutes.js';
import { vehicleRoutes } from './vehicleRoutes.js';

export const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/vehicles', vehicleRoutes);
routes.use('/inspections', inspectionRoutes);
