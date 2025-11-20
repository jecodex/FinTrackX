import { YOUR_GOOGLE_CLIENT_ID } from '../env';

export const googleConfig = {
  issuer: 'https://accounts.google.com',
  clientId: YOUR_GOOGLE_CLIENT_ID,
  redirectUrl: 'com.fintrackx:/oauth2redirect/google',
  scopes: [
    'openid',
    'profile',
    'email',
    'https://www.googleapis.com/auth/drive.file',
    // 'https://www.googleapis.com/auth/drive.appdata',
  ],
};
