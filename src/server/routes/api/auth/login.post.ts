import { createError, defineEventHandler, readBody, setCookie } from 'h3';
import jwt from 'jsonwebtoken';
// In a real app, you'd fetch this from your database
// and use password encryption
const fakeUserService = {
  findByCredentials: async (email: string, password: string) => {
    if (email === 'vip@club.com' && password === 'password123') {
      return { id: 'user-42', name: 'VIP Guest', email: 'vip@club.com' };
    }
    return null;
  },
};
export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const user = await fakeUserService.findByCredentials(
    body.email,
    body.password
  );
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid credentials. No VIP pass for you.',
    });
  }
  const payload = { userId: user.id, email: user.email };
  const secret = process.env['JWT_SECRET'];

  if (!secret) throw new Error('JWT_SECRET is not defined!');
  const token = jwt.sign(payload, secret, { expiresIn: '7d' });
  setCookie(event, 'auth_token', token, {
    httpOnly: true,
    secure: process.env['NODE_ENV'] === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
  });
  return { user: { name: user.name, email: user.email } };
});
