import { rewrite, next } from '@vercel/functions';

export default function middleware(request) {
  const url = new URL(request.url);
  const host = request.headers.get('host') || '';

  // If request is on the web subdomain, rewrite root to /web
  if (host.startsWith('web.')) {
    if (url.pathname === '/' || url.pathname === '') {
      url.pathname = '/web';
      return rewrite(url);
    }
  }

  return next();
}

export const config = {
  matcher: ['/']
};
