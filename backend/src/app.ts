import './config/env';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes';
import { errorMiddleware } from './middleware/errorMiddleware';
import { apiLimiter } from './middleware/rateLimitMiddleware';
import { validateEmailConfiguration } from './services/email.service';

const app = express();
validateEmailConfiguration();
// Vercel sits behind exactly one proxy hop.
app.set('trust proxy', 1);

// Security Headers
app.use(helmet());

// CORS configuration - Allow only specific frontend and admin origins
const allowedOrigins = [
  'https://mauryaandco.com',
  'https://www.mauryaandco.com',
  process.env.FRONTEND_URL,
  process.env.ADMIN_URL,
  'http://localhost:3000',
  'http://localhost:3001',
].filter((origin): origin is string => Boolean(origin));

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);

      if (allowedOrigins.indexOf(origin) !== -1) {
        return callback(null, true);
      } else {
        const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
        const error = Object.assign(new Error(msg), { status: 403 });
        return callback(error, false);
      }
    },
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Logging
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Body Parsers with limits
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Global Rate Limiter
app.use('/api', apiLimiter);

// API Routes
app.use('/api', routes);

// 404 Route handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    errors: [],
  });
});

// Error Handling Middleware
app.use(errorMiddleware);

export default app;
