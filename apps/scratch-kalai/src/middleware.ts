export { auth as middleware } from '@/auth';

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - api/auth (next-auth routes)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - login, signup routes (public auth pages)
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|login|signup).*)',
  ],
};
