import 'dotenv/config';

function getRequiredEnv(key: string): string {
  const value = process.env[key];

  if (!value?.trim()) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
}

export const env = {
  baseURL: getRequiredEnv('API_BASE_URL').replace(/\/+$/, ''),
  email: getRequiredEnv('API_EMAIL'),
  password: getRequiredEnv('API_PASSWORD'),
};
