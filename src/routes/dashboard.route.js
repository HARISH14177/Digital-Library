import express from "express";
import {
  dashboardSummary,
  topBorrowedBooks,
  activeUsers,
} from "../controllers/dashboard.controller.js";

import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.get("/summary", authenticate, dashboardSummary);
router.get("/top-books", authenticate, topBorrowedBooks);
router.get("/active-users", authenticate, activeUsers);

export default router;
