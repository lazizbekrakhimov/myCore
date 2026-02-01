export type ConfigType = {
  PORT: number;
  DB_URL: string;
  OWNER_NAME: string;
  OWNER_EMAIL: string;
  OWNER_PASSWORD: string;
  TOKEN: {
    ACCESS_KEY: string;
    ACCESS_TIME: number;
    REFRESH_KEY: string;
    REFRESH_TIME: number;
  };
};
