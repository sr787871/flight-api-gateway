import rateLimit from 'express-rate-limit';

export const gatewayRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // 100 requests per IP per window
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests sent to API Gateway, please try again later',
        data: {},
        error: { explanation: 'Gateway rate limit exceeded' }
    }
});
