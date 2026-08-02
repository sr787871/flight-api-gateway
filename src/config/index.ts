import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 4000;
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_airplane_booking_2026';
export const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:5001';
export const FLIGHT_SERVICE_URL = process.env.FLIGHT_SERVICE_URL || 'http://localhost:3000';
export const BOOKING_SERVICE_URL = process.env.BOOKING_SERVICE_URL || 'http://localhost:8080';
export const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS || '*';
export { logger } from './logger-config';

