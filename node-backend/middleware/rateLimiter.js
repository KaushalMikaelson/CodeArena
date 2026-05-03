import rateLimit from 'express-rate-limit';
import config from '../config/config.js';
import errorHandler from '../utils/errorHandler.js';

/**
 * General API rate limiter.
 * Applies a sliding-window limit to all /api routes.
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: config.rateLimit,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next, options) => {
    next(new errorHandler.RateLimitError(Math.ceil(options.windowMs / 1000)));
  },
});

/**
 * Strict limiter for auth endpoints (register / login).
 * Prevents brute-force attacks.
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many auth attempts, please try again later.',
  handler: (req, res, next, options) => {
    next(new errorHandler.RateLimitError(Math.ceil(options.windowMs / 1000)));
  },
});

export default { apiLimiter, authLimiter };
