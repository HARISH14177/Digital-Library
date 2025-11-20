import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import authRoutes from './routes/auth.route.js';
import userRoutes from './routes/user.route.js';
import bookRoutes from './routes/book.route.js';
import memberRoutes from './routes/member.route.js';
import borrowRoutes from './routes/borrow.route.js';
import orgRoutes from './routes/org.route.js';
import dashboardRoutes from './routes/dashboard.route.js';
const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/borrow', borrowRoutes);
app.use('/api/org', orgRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/', (req, res) => res.json({ message: 'Digital Library  API' }));

export default app;
