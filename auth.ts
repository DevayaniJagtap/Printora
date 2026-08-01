/* ─────────────────────────────────────────────────────────────
   Printora – NextAuth (Auth.js v5) config
   Scope: OAuth (Google/Microsoft/Apple) ONLY. Email/password stays on
   the existing bcrypt + signed-cookie system in actions/user.ts and
   lib/session.ts — nothing about that flow changes.

   Bridge strategy: on a successful OAuth sign-in, the signIn() callback
   below finds-or-creates the corresponding Mongoose User document, then
   calls the EXISTING createSession() to set the app's own printora_session
   cookie. From that point on the rest of the app (getCurrentUser(),
   withAuth(), AuthContext, every protected page/Server Action) sees an
   OAuth login exactly the same way it sees a password login — no other
   file needs to know NextAuth exists. NextAuth's own session cookie is
   set alongside this but is otherwise unused by the app.

   Providers are only registered when their credentials are present in
   the environment, so a fresh checkout with no OAuth apps configured yet
   still boots cleanly (see SocialLogin.tsx for the matching "not
   configured" UI this enables).
   ───────────────────────────────────────────────────────────── */

import NextAuth, { type NextAuthConfig } from 'next-auth';
import Google from 'next-auth/providers/google';
import MicrosoftEntraID from 'next-auth/providers/microsoft-entra-id';
import Apple from 'next-auth/providers/apple';
import { dbConnect } from '@/lib/mongodb';
import { User, type UserDocument } from '@/models/User';
import { createSession } from '@/lib/session';

export const AUTH_PROVIDERS_ENABLED = {
  google: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
  microsoft: Boolean(process.env.MICROSOFT_CLIENT_ID && process.env.MICROSOFT_CLIENT_SECRET),
  apple: Boolean(process.env.APPLE_CLIENT_ID && process.env.APPLE_CLIENT_SECRET),
} as const;

const providers: NextAuthConfig['providers'] = [];

if (AUTH_PROVIDERS_ENABLED.google) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  );
}

if (AUTH_PROVIDERS_ENABLED.microsoft) {
  providers.push(
    MicrosoftEntraID({
      // Auth.js's default provider id is "microsoft-entra-id" — overridden
      // to the shorter "microsoft" to match this app's UserDocument.provider
      // enum and SocialLogin.tsx's provider ids.
      id: 'microsoft',
      clientId: process.env.MICROSOFT_CLIENT_ID,
      clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
      issuer: `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID ?? 'common'}/v2.0`,
    }),
  );
}

if (AUTH_PROVIDERS_ENABLED.apple) {
  providers.push(
    Apple({
      clientId: process.env.APPLE_CLIENT_ID,
      clientSecret: process.env.APPLE_CLIENT_SECRET,
    }),
  );
}

export const { handlers } = NextAuth({
  providers,
  secret: process.env.AUTH_SECRET,
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/signin',
    error: '/signin',
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      // Only OAuth ever reaches this app (no Credentials provider is
      // registered — email/password never goes through NextAuth).
      if (!account) return false;

      if (!user.email) {
        // Apple in particular can omit email if the user denies the scope.
        return '/signin?error=OAuthNoEmail';
      }

      // Most providers only ever issue verified emails, but guard against
      // auto-linking an OAuth login to an existing account on an email a
      // provider explicitly reports as unverified.
      const emailVerified = (profile as { email_verified?: boolean } | undefined)?.email_verified;
      if (emailVerified === false) {
        return '/signin?error=OAuthEmailNotVerified';
      }

      await dbConnect();
      const email = user.email.toLowerCase();
      let dbUser = await User.findOne({ email });

      if (!dbUser) {
        const nameParts = (user.name ?? email.split('@')[0]).trim().split(/\s+/);
        const firstName = nameParts[0] || 'User';
        const lastName = nameParts.slice(1).join(' ');

        dbUser = await User.create({
          firstName,
          lastName,
          email,
          // Statically `string` on Auth.js's Account type, but at runtime
          // this is always one of the three provider ids registered above.
          provider: account.provider as UserDocument['provider'],
          providerAccountId: account.providerAccountId,
          image: user.image ?? undefined,
          createdAt: new Date().toISOString(),
        });
      } else if (!dbUser.image && user.image) {
        dbUser.image = user.image;
        await dbUser.save();
      }

      if (dbUser.disabled) {
        return '/signin?error=AccountDisabled';
      }

      await createSession(dbUser._id.toString(), dbUser.role);
      return true;
    },
  },
});
