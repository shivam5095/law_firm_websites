"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("./config/env");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const routes_1 = __importDefault(require("./routes"));
const errorMiddleware_1 = require("./middleware/errorMiddleware");
const rateLimitMiddleware_1 = require("./middleware/rateLimitMiddleware");
const email_service_1 = require("./services/email.service");
const app = (0, express_1.default)();
(0, email_service_1.validateEmailConfiguration)();
// Vercel sits behind exactly one proxy hop.
app.set('trust proxy', 1);
// Security Headers
app.use((0, helmet_1.default)());
// CORS configuration - Allow only specific frontend and admin origins
const allowedOrigins = [
    'https://mauryaandco.com',
    'https://www.mauryaandco.com',
    process.env.FRONTEND_URL,
    process.env.ADMIN_URL,
    'http://localhost:3000',
    'http://localhost:3001',
].filter((origin) => Boolean(origin));
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin)
            return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1) {
            return callback(null, true);
        }
        else {
            const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
            const error = Object.assign(new Error(msg), { status: 403 });
            return callback(error, false);
        }
    },
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));
// Logging
app.use((0, morgan_1.default)(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
// Body Parsers with limits
app.use(express_1.default.json({ limit: '10kb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10kb' }));
// Global Rate Limiter
app.use('/api', rateLimitMiddleware_1.apiLimiter);
// API Routes
app.use('/api', routes_1.default);
// 404 Route handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`,
        errors: [],
    });
});
// Error Handling Middleware
app.use(errorMiddleware_1.errorMiddleware);
exports.default = app;
