import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';

export interface GatewayRequest extends Request {
    user?: {
        id: number;
        email: string;
        role: string;
    };
}

const PUBLIC_ROUTES = [
    '/health',
    '/api/v1/users/signup',
    '/api/v1/users/login',
    '/api/v1/users/refresh-token',
    '/api/v1/users/forgot-password',
    '/api/v1/users/reset-password',
];

export const checkGatewayAuth = (req: GatewayRequest, res: Response, next: NextFunction) => {
    // 1. Bypass public endpoints & options preflight requests
    if (req.method === 'OPTIONS' || PUBLIC_ROUTES.includes(req.path)) {
        return next();
    }

    // 2. Extract Bearer token
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized: Missing or malformed Bearer authorization token',
            data: {},
            error: { explanation: 'No JWT token provided in Authorization header' }
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        // 3. Verify JWT token at Gateway boundary
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number; email: string; role: string };
        req.user = decoded;

        // 4. Inject verified user context headers into downstream request
        req.headers['x-user-id'] = String(decoded.id);
        req.headers['x-user-email'] = String(decoded.email);
        req.headers['x-user-role'] = String(decoded.role);

        next();
    } catch (err: any) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized: Invalid or expired JWT token',
            data: {},
            error: { explanation: err.message || 'JWT verification failed at API Gateway' }
        });
    }
};
