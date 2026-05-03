import express from 'express';
import config from './config/config.js';
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import errorMiddleware from './middleware/errorMiddleware.js';
import { apiLimiter } from './middleware/rateLimiter.js';

const app = express();

// ─── Security ───────────────────────────────────────────────────────────────
app.use(helmet());

// Adjust CORS origins via CORS_ORIGIN env var in production
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
};
app.use(cors(corsOptions));

// ─── Body Parsing ────────────────────────────────────────────────────────────
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ─── Rate Limiting ───────────────────────────────────────────────────────────
app.use('/api/', apiLimiter);

// ─── Health / Test Route ─────────────────────────────────────────────────────
app.get('/api/test', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'CodeArena API is up and running 🚀',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// ─── Application Routes ──────────────────────────────────────────────────────
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/user', userRouter);

// ─── Error Handling ──────────────────────────────────────────────────────────
app.use(errorMiddleware);

export default app;
