import "dotenv/config";

export const ENV={
  PORT:process.env.port || 3000,
  MONGO_URI: process.env.MONGO_URI,
  NODE_ENV: process.env.NODE_ENV,
}