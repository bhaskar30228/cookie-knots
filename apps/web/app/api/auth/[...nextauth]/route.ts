// app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions } from "next-auth";
import Google from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!
        })
    ],
    callbacks: {
        async jwt({ token, account }) {
            if (account) {
                token.googleId = account.providerAccountId;
            }
            return token;
        },
        async session({ session, token }) {
            (session as any).googleId = token.googleId;
            return session;
        },
    }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };