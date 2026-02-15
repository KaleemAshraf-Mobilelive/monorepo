function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  get API_URL() {
    return process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'https://api.hellokal.ai';
  },
  get NEXT_PUBLIC_API_URL() {
    return process.env.NEXT_PUBLIC_API_URL || 'https://api.hellokal.ai';
  },
  get NEXTAUTH_SECRET() {
    return getEnvVar('NEXTAUTH_SECRET');
  },
  get NEXTAUTH_URL() {
    return process.env.NEXTAUTH_URL || 'http://localhost:3000';
  },
} as const;
