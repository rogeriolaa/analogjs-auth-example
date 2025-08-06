import { createError, defineEventHandler, getCookie, sendRedirect } from 'h3';
import jwt from 'jsonwebtoken';
declare module 'h3' {
  interface H3EventContext {
    user?: { userId: string; email: string };
  }
}
export default defineEventHandler(async (event) => {
  const publicRoutes = ['/api/auth/login', '/api/auth/logout'];
  const url = event.node.req.url || '';
  if (publicRoutes.includes(url) || !url.startsWith('/api/')) {
    return;
  }
  const token = getCookie(event, 'auth_token');
  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Authentication required. Show me your pass.',
    });
  }
  try {
    const secret = process.env['JWT_SECRET'];
    if (!secret)
      throw createError({
        statusCode: 500,
        statusMessage: 'Server misconfiguration: JWT_SECRET is missing.',
      });
    const decoded = jwt.verify(token, secret) as {
      userId: string;
      email: string;
    };
    event.context.user = decoded;
    return;
  } catch (error) {
    event.node.res.statusCode = 401;
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid or expired token. Get out!',
    });
  }
});
