import express, { Request, Response } from 'express';
import cors from 'cors';
import { PORT, ALLOWED_ORIGINS } from './config';
import { checkGatewayAuth, gatewayRateLimiter } from './middlewares';
import { userServiceProxy, flightServiceProxy, bookingServiceProxy } from './proxies';

const app = express();

// Global Security Middlewares
app.use(cors({ origin: ALLOWED_ORIGINS }));
app.use(gatewayRateLimiter);

// Gateway Health Check (Public)
app.get('/health', (req: Request, res: Response) => {
    return res.status(200).json({
        status: 'ok',
        service: 'API-GATEWAY',
        timestamp: new Date().toISOString(),
    });
});

// Central Gateway JWT Authentication Middleware
app.use(checkGatewayAuth);

// Microservice Route Proxies
app.use('/api/v1/users', userServiceProxy);
app.use('/api/v1/flights', flightServiceProxy);
app.use('/api/v1/airplanes', flightServiceProxy);
app.use('/api/v1/airports', flightServiceProxy);
app.use('/api/v1/cities', flightServiceProxy);
app.use('/api/v1/bookings', bookingServiceProxy);

app.listen(PORT, () => {
    console.log(`🚀 API Gateway running successfully on PORT: ${PORT}`);
    console.log(`📡 User Service Proxy  ➔ ${process.env.USER_SERVICE_URL || 'http://localhost:5001'}`);
    console.log(`✈️ Flight Service Proxy ➔ ${process.env.FLIGHT_SERVICE_URL || 'http://localhost:3000'}`);
    console.log(`🎟️ Booking Service Proxy➔ ${process.env.BOOKING_SERVICE_URL || 'http://localhost:8080'}`);
});
