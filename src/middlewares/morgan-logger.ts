import morgan from 'morgan';
import { logger } from '../config/logger-config';

/**
 * Morgan HTTP request logger — pipes output to the Gateway's Winston logger.
 * Format: METHOD URL STATUS content-length - response-time ms
 * Example: POST /api/v1/bookings 201 342 - 87.432 ms
 */
const morganStream = {
    write: (message: string) => {
        // Morgan appends a newline; trim it before passing to winston
        logger.info(message.trim());
    },
};

export const morganLogger = morgan(
    ':method :url :status :res[content-length] - :response-time ms',
    { stream: morganStream }
);
