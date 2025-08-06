import { defineEventHandler, setCookie } from 'h3';
export default defineEventHandler((event) => {
  setCookie(event, 'auth_token', '', {
    httpOnly: true,
    secure: process.env['NODE_ENV'] === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0, // Expire the cookie immediately.
  });
  return { message: 'Logout successful. Come back soon!' };
});
