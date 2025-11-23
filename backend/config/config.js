require("dotenv").config();

const sharedPool = {
  max: parseInt(process.env.DB_POOL_MAX, 10) || 10,
  min: parseInt(process.env.DB_POOL_MIN, 10) || 0,
  idle: parseInt(process.env.DB_POOL_IDLE, 10) || 10000,
  acquire: parseInt(process.env.DB_POOL_ACQUIRE, 10) || 30000,
};

module.exports = {
  development: {
    username: process.env.DB_USER || "your_db_user",
    password: process.env.DB_PASS || "your_db_password",
    database: process.env.DB_NAME || "hrms_db_dev",
    host: process.env.DB_HOST || "127.0.0.1",
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
    dialect: "postgres",
    logging: false,
    pool: sharedPool,
  },

  test: {
    username: process.env.DB_USER || "your_db_user",
    password: process.env.DB_PASS || "your_db_password",
    database: process.env.DB_TEST_NAME || "hrms_db_test",
    host: process.env.DB_HOST || "127.0.0.1",
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
    dialect: "postgres",
    logging: false,
    pool: sharedPool,
  },

  production: (function () {
    if (process.env.DATABASE_URL) {
      return {
        use_env_variable: "DATABASE_URL",
        dialect: "postgres",
        logging: false,
        pool: sharedPool,
        dialectOptions: {
          ssl: {
            require: true,
            rejectUnauthorized:
              process.env.DB_REJECT_UNAUTHORIZED === "true" ? true : false,
          },
        },
      };
    }

    // Otherwise read explicit env vars
    return {
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME || "hrms_db_prod",
      host: process.env.DB_HOST,
      port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
      dialect: "postgres",
      logging: false,
      pool: sharedPool,
      dialectOptions:
        process.env.DB_SSL === "true"
          ? {
              ssl: {
                require: true,
                rejectUnauthorized:
                  process.env.DB_REJECT_UNAUTHORIZED === "true" ? true : false,
              },
            }
          : {},
    };
  })(),
};
