import express from 'express';
const router = express.Router();
import controller from './controllers/gatewayControlles.js';

router.post('/', controller.createGateway);
router.get('/', controller.listGateways);
router.get('/:id', controller.getGateway);
router.delete('/:id', controller.deleteGateway);

export default router;

