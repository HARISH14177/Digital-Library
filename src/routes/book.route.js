import express from 'express';
import {listBooks,createBook,updateBook,deleteBook} from "../controllers/book.controller.js";
import{authenticate,authorize} from '../middleware/auth.js';
const router = express.Router();
router.get('/', authenticate, listBooks);
router.post('/', authenticate, authorize(['ADMIN','STAFF']), createBook);
router.put('/:id', authenticate, authorize(['ADMIN','STAFF']), updateBook);
router.delete('/:id', authenticate, authorize(['ADMIN']), deleteBook);
export default router;