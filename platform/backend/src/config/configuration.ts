export default () => ({
  port: parseInt(process.env.PORT || '3001', 10),
  database: {
    url: process.env.DATABASE_URL,
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'dev-secret-change-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },
  blockchain: {
    rpcUrl: process.env.POLYGON_RPC_URL || 'https://polygon-rpc.com',
    privateKey: process.env.PLATFORM_PRIVATE_KEY,
    contracts: {
      complianceModule: process.env.COMPLIANCE_MODULE_ADDRESS,
      tokenFactory: process.env.TOKEN_FACTORY_ADDRESS,
      dividendDistributor: process.env.DIVIDEND_DISTRIBUTOR_ADDRESS,
      marketplace: process.env.MARKETPLACE_ADDRESS,
      spvRegistry: process.env.SPV_REGISTRY_ADDRESS,
    },
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
  },
  payments: {
    mercadopago: {
      accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN,
    },
    stripe: {
      secretKey: process.env.STRIPE_SECRET_KEY,
      webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
    },
  },
  kyc: {
    sumsub: {
      appToken: process.env.SUMSUB_APP_TOKEN,
      secretKey: process.env.SUMSUB_SECRET_KEY,
    },
  },
  storage: {
    s3: {
      bucket: process.env.S3_BUCKET,
      region: process.env.S3_REGION || 'us-east-1',
      accessKeyId: process.env.S3_ACCESS_KEY_ID,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
    },
  },
});
