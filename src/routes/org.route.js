import express from 'express';
import { getSubscription, updateSubscription } from '../controllers/org.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
const router = express.Router();
router.get('/subscription', authenticate, authorize(['ADMIN']), getSubscription);
router.put('/subscription', authenticate, authorize(['ADMIN']), updateSubscription);
export default router;
