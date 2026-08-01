import { createProxyMiddleware } from 'http-proxy-middleware';
import { USER_SERVICE_URL, FLIGHT_SERVICE_URL, BOOKING_SERVICE_URL } from '../config';

export const userServiceProxy = createProxyMiddleware({
    target: USER_SERVICE_URL,
    changeOrigin: true,
});

export const flightServiceProxy = createProxyMiddleware({
    target: FLIGHT_SERVICE_URL,
    changeOrigin: true,
});

export const bookingServiceProxy = createProxyMiddleware({
    target: BOOKING_SERVICE_URL,
    changeOrigin: true,
});
