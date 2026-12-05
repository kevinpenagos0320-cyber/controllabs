import { Router } from 'express';
import { EnviromentController } from '../controllers/environment.controller';

const router = Router();

router.get('/', EnviromentController.getEnviromentById);
router.post('/', EnviromentController.createEnviroment);
router.patch('/:id', EnviromentController.updateEnvironment);

export default router;