export const gatewaySwaggerOptions = {
    explorer: true,
    swaggerOptions: {
        urls: [
            {
                url: '/api-docs/user-service.json',
                name: '👤 User Service APIs'
            },
            {
                url: '/api-docs/flight-service.json',
                name: '✈️ Flight Service APIs'
            },
            {
                url: '/api-docs/booking-service.json',
                name: '🎫 Booking Service APIs'
            }
        ]
    }
};
