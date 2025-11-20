import express from 'express';
import { borrowBook, returnBook, listBorrowRecords } from '../controllers/borrow.controller.js';
import { authenticate } from '../middleware/auth.js';
const router = express.Router();
router.get('/', authenticate, listBorrowRecords);
router.post('/', authenticate, borrowBook);
router.put('/return/:id', authenticate, returnBook);
export default router;
