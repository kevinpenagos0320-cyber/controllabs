import { Router } from 'express';
import { EnviromentController } from '../controllers/environment.controller';

const router = Router();

router.post('/', EnviromentController.createEquipment);
router.get('/', EnviromentController.getEquipment);
router.patch('/:id', EnviromentController.updateEquipment);

export default router;