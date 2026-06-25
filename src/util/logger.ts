import pino from 'pino'

/**
 * Client-side logger configuration
 * Uses Pino for structured logging in the browser.
 */
const logger = pino({
    level: import.meta.env.MODE === 'production' ? 'warn' : 'debug',
    browser: {
        asObject: true
    }
})

export default logger;
