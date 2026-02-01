import dotenv from 'dotenv';
import { ConfigType } from './type.config';
dotenv.config();

export const config: ConfigType = {
  PORT: Number(process.env.PORT),
  DB_URL: String(process.env.DB_URL),
  OWNER_NAME: String(process.env.OWNER_NAME),
  OWNER_EMAIL: String(process.env.OWNER_EMAIL),
  OWNER_PASSWORD: String(process.env.OWNER_PASSWORD),
  TOKEN: {
    ACCESS_KEY: String(process.env.ACCESS_KEY),
    ACCESS_TIME: Number(process.env.ACCESS_TIME),
    REFRESH_KEY: String(process.env.REFRESH_KEY),
    REFRESH_TIME: Number(process.env.REFRESH_TIME),
  },
};
