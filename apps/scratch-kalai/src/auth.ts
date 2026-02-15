import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { signIn as apiSignIn } from '@features/auth/services/auth.service';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        try {
          const response = await apiSignIn(
            credentials.email as string,
            credentials.password as string,
          );

          if (response.statusCode === 200 && response.data?.user) {
            const { user, access_token, refresh_token } = response.data;
            return {
              id: String(user.id),
              email: user.email,
              name: `${user.firstName} ${user.lastName}`,
              firstName: user.firstName,
              lastName: user.lastName,
              companyName: user.companyName,
              accessToken: access_token,
              refreshToken: refresh_token,
            };
          }

          return null;
        } catch {
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.firstName = (user as Record<string, unknown>).firstName as string;
        token.lastName = (user as Record<string, unknown>).lastName as string;
        token.companyName = (user as Record<string, unknown>).companyName as string;
        token.accessToken = (user as Record<string, unknown>).accessToken as string;
        token.refreshToken = (user as Record<string, unknown>).refreshToken as string;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const user = session.user as any;
        user.firstName = token.firstName;
        user.lastName = token.lastName;
        user.companyName = token.companyName;
        user.accessToken = token.accessToken;
      }
      return session;
    },
  },
});
