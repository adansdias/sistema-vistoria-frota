import { Router } from 'express';
import { InspectionController } from '../controllers/InspectionController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const inspectionController = new InspectionController();

export const inspectionRoutes = Router();

inspectionRoutes.use(authMiddleware);
inspectionRoutes.get('/', inspectionController.index);
inspectionRoutes.post('/', inspectionController.store);
inspectionRoutes.put('/:id', inspectionController.update);
inspectionRoutes.delete('/:id', inspectionController.delete);
