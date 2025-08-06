import { createError, defineEventHandler } from 'h3';
export default defineEventHandler((event) => {
  const user = event.context['user'];
  if (!user) {
    return null;
  }
  return {
    profile: {
      id: user.userId,
      email: user.email,
      favoriteCatMeme: 'https://i.imgur.com/longcat.jpg',
      message: 'Welcome to the VIP section!',
    },
  };
});
