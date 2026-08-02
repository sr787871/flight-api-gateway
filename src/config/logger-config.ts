import { createLogger, format, transports } from 'winston';
const { combine, timestamp, label, printf, colorize } = format;

const customFormat = printf(({ level, message, label, timestamp }) => {
    return `${timestamp} : [${label}] : ${level} : ${message}`;
});

export const logger = createLogger({
    format: combine(
        label({ label: 'API-GATEWAY' }),
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        customFormat
    ),
    transports: [
        new transports.Console({
            format: combine(
                colorize(),
                label({ label: 'API-GATEWAY' }),
                timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                customFormat
            )
        }),
        new transports.File({ filename: 'gateway.log' })
    ],
});
