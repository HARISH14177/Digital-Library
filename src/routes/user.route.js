import express from "express";
import {
  createUser,
  listUsers,
  deleteUser,
  getUserById
} from "../controllers/user.controller.js";

import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticate, authorize(["ADMIN"]), createUser);
router.get("/", authenticate, authorize(["ADMIN"]), listUsers);
router.get("/:id", authenticate, authorize(["ADMIN"]), getUserById);
router.delete("/:id", authenticate, authorize(["ADMIN"]), deleteUser);

export default router;
