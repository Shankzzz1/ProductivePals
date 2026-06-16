import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT || 5000,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  CLIENT_URL: process.env.CLIENT_URL,
  GUEST_TOKEN_EXPIRY:
    process.env.GUEST_TOKEN_EXPIRY || "12h",
  IDLE_TIMEOUT_SECONDS:
    Number(process.env.IDLE_TIMEOUT_SECONDS || 60)
};