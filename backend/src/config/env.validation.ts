import Joi from 'joi';

export const envSchema = Joi.object({
  PORT: Joi.number().port().default(3001),
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  JWT_SECRET: Joi.string().min(32).required(),
  GEMINI_API_KEY: Joi.string().allow('', null).optional(),

  ENABLE_SWAGGER: Joi.boolean().default(false),
  ENABLE_RATE_LIMIT: Joi.boolean().default(true),
  RATE_LIMIT_TTL_MS: Joi.number().integer().min(1000).default(60000),
  RATE_LIMIT_MAX: Joi.number().integer().min(1).default(60),

  DB_HOST: Joi.string().when('NODE_ENV', {
    is: 'production',
    then: Joi.required(),
    otherwise: Joi.string().allow('', null).optional(),
  }),
  DB_PORT: Joi.number().port().default(5432),
  DB_USERNAME: Joi.string().when('NODE_ENV', {
    is: 'production',
    then: Joi.required(),
    otherwise: Joi.string().allow('', null).optional(),
  }),
  DB_PASSWORD: Joi.string().when('NODE_ENV', {
    is: 'production',
    then: Joi.required(),
    otherwise: Joi.string().allow('', null).optional(),
  }),
  DB_DATABASE: Joi.string().required(),

  SMTP_HOST: Joi.string().allow('', null).optional(),
  SMTP_PORT: Joi.number().port().default(587),
  SMTP_SECURE: Joi.boolean().default(false),
  SMTP_USER: Joi.string().allow('', null).optional(),
  SMTP_PASSWORD: Joi.string().allow('', null).optional(),
  SMTP_FROM: Joi.string().email().allow('', null).optional(),

  MPESA_ENV: Joi.string().valid('sandbox', 'production').default('sandbox'),
  MPESA_CONSUMER_KEY: Joi.string().allow('', null).optional(),
  MPESA_CONSUMER_SECRET: Joi.string().allow('', null).optional(),
  MPESA_PASSKEY: Joi.string().allow('', null).optional(),
  MPESA_SHORTCODE: Joi.string().allow('', null).optional(),
  MPESA_CALLBACK_URL: Joi.string().uri().allow('', null).optional(),
});
