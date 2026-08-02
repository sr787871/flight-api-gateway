import express, { Request, Response } from 'express';
import cors from 'cors';
import axios from 'axios';
import swaggerUi from 'swagger-ui-express';
import { PORT, ALLOWED_ORIGINS, USER_SERVICE_URL, FLIGHT_SERVICE_URL, BOOKING_SERVICE_URL } from './config';
import { checkGatewayAuth, gatewayRateLimiter, morganLogger } from './middlewares';
import { userServiceProxy, flightServiceProxy, bookingServiceProxy } from './proxies';
import { gatewaySwaggerOptions } from './config/swagger-gateway-config';

const app = express();

// HTTP Request Logging (first — logs all traffic including rejected requests)
app.use(morganLogger);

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

// JSON Spec Proxies for Centralized Swagger UI
app.get('/api-docs/user-service.json', async (req: Request, res: Response) => {
    try {
        const response = await axios.get(`${USER_SERVICE_URL}/api-docs.json`);
        return res.json(response.data);
    } catch (err) {
        return res.status(502).json({ error: 'User-Service Swagger spec unavailable' });
    }
});

app.get('/api-docs/flight-service.json', async (req: Request, res: Response) => {
    try {
        const response = await axios.get(`${FLIGHT_SERVICE_URL}/api-docs.json`);
        return res.json(response.data);
    } catch (err) {
        return res.status(502).json({ error: 'Flight-Service Swagger spec unavailable' });
    }
});

app.get('/api-docs/booking-service.json', async (req: Request, res: Response) => {
    try {
        const response = await axios.get(`${BOOKING_SERVICE_URL}/api-docs.json`);
        return res.json(response.data);
    } catch (err) {
        return res.status(502).json({ error: 'Booking-Service Swagger spec unavailable' });
    }
});

// Centralized Universal Swagger UI Portal
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(undefined, gatewaySwaggerOptions));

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
    console.log(`📚 Universal Swagger UI Portal ➔ http://localhost:${PORT}/api-docs`);
    console.log(`📡 User Service Proxy         ➔ ${USER_SERVICE_URL}`);
    console.log(`✈️ Flight Service Proxy        ➔ ${FLIGHT_SERVICE_URL}`);
    console.log(`🎟️ Booking Service Proxy       ➔ ${BOOKING_SERVICE_URL}`);
});
