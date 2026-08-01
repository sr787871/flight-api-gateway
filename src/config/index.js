const dotenv = require('dotenv')

dotenv.config({quiet: process.env.NODE_ENV === 'production'})

module.exports = {
    PORT: process.env.PORT || 4000,
    SERVICES: {
        FLIGHT_SERVICE: process.env.FLIGHT_SERVICE_URL || 'http://localhost:3000'
    }
}