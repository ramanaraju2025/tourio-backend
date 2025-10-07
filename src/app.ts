import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.routes';
import protectedRoutes from './routes/protected.routes';
import userRoutes from './routes/user.routes';
import reviewRoutes from  './routes/review.routes';
import bookingRoutes from  './routes/booking.routes';
import { connectDB } from './config/database';
import { errorHandler } from './middlewares/error.middleware';

connectDB();

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api', protectedRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/bookings', bookingRoutes);

// basic health check
app.get('/health', (req, res) => res.json({ ok: true }));

// Error handler (must be last)
app.use(errorHandler);

export default app;
