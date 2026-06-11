import { Router } from 'express';
import { VehicleController } from '../controllers/VehicleController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const vehicleController = new VehicleController();

export const vehicleRoutes = Router();

vehicleRoutes.use(authMiddleware);
vehicleRoutes.get('/', vehicleController.index);
vehicleRoutes.post('/', vehicleController.store);
vehicleRoutes.put('/:id', vehicleController.update);
vehicleRoutes.delete('/:id', vehicleController.delete);
