import express from 'express';
import {
  createMember,
  getMembers,
  updateMember,
  deleteMember,
  getMemberById
} from '../controllers/member.controller.js';

import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, createMember);

router.get('/', authenticate, getMembers);

router.get('/:id', authenticate, getMemberById);

router.put('/:id', authenticate, updateMember);

router.delete('/:id', authenticate, deleteMember);

export default router;
