import prisma from '../config/prisma.js';
import bcrypt from 'bcrypt';

export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const orgId = req.user.organizationId;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already used' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { name, email, password: hashed, role: role || 'STAFF', organizationId: orgId } });
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const listUsers = async (req, res) => {
  const orgId = req.user.organizationId;
  const users = await prisma.user.findMany({ where: { organizationId: orgId }, select: { id: true, name: true, email: true, role: true } });
  res.json(users);
};
export const getUserById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const orgId = req.user.organizationId;
    const user = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!user || user.organizationId !== orgId) return res.status(404).json({ message: 'User not found' });
    await prisma.user.delete({ where: { id: Number(id) } });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
