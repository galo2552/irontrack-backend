import dotenv from "dotenv";

dotenv.config();

export const environment = {
  PORT: process.env.PORT || 5000,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "2h",
  ENVIRONMENT: process.env.ENVIRONMENT || "dev",
};