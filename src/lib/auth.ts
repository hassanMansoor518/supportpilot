import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import AzureADProvider from "next-auth/providers/azure-ad";
import connectDb from "./db";
import User from "../model/user.model";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: 'Email', type: 'text' },
                password: { label: 'Password', type: 'password' }
            },
            async authorize(credentials) {
                const email = credentials?.email?.toLowerCase().trim();
                const password = credentials?.password;
                
                if (!email || !password) {
                    throw new Error("Email and password are required");
                }
                
                await connectDb();
                
                const user = await User.findOne({ email });
                
                if (!user) {
                    throw new Error("No user found with this email");
                }
                
                if (user.provider !== "credentials" && !user.password) {
                    throw new Error(`Please log in with ${user.provider}`);
                }
                
                const isMatch = await bcrypt.compare(password, user.password);
                if (!isMatch) {
                    throw new Error("Incorrect password");
                }
                
                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    image: user.image,
                    role: user.role,
                };
            },
        }),
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            allowDangerousEmailAccountLinking: true,
        }),
        GithubProvider({
            clientId: process.env.GITHUB_CLIENT_ID || "",
            clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
            allowDangerousEmailAccountLinking: true,
        }),
        AzureADProvider({
            id: "microsoft",
            name: "Microsoft",
            clientId: process.env.MICROSOFT_CLIENT_ID || process.env.AZURE_AD_CLIENT_ID || "",
            clientSecret: process.env.MICROSOFT_CLIENT_SECRET || process.env.AZURE_AD_CLIENT_SECRET || "",
            tenantId: process.env.MICROSOFT_TENANT_ID || process.env.AZURE_AD_TENANT_ID || "common",
            allowDangerousEmailAccountLinking: true,
        }),
        AzureADProvider({
            id: "azure-ad",
            name: "Azure Active Directory",
            clientId: process.env.AZURE_AD_CLIENT_ID || process.env.MICROSOFT_CLIENT_ID || "",
            clientSecret: process.env.AZURE_AD_CLIENT_SECRET || process.env.MICROSOFT_CLIENT_SECRET || "",
            tenantId: process.env.AZURE_AD_TENANT_ID || process.env.MICROSOFT_TENANT_ID || "common",
            allowDangerousEmailAccountLinking: true,
        }),
    ],
    callbacks: {
        async signIn({ account, user }) {
            const oauthProviders = ["google", "github", "microsoft", "azure-ad"];
            if (account?.provider && oauthProviders.includes(account.provider)) {
                try {
                    await connectDb();
                    const email = user.email ? user.email.toLowerCase().trim() : null;
                    if (!email) {
                        console.error(`OAuth error: ${account.provider} did not provide an email address.`);
                        return false;
                    }
                    
                    let existUser = await User.findOne({ email });
                    
                    if (!existUser) {
                        existUser = await User.create({
                            name: user.name || email.split("@")[0],
                            email: email,
                            image: user.image || "",
                            provider: account.provider,
                            emailVerified: true
                        });
                    } else {
                        // User exists; ensure emailVerified is true when signing in with verified OAuth
                        let updated = false;
                        if (!existUser.emailVerified) {
                            existUser.emailVerified = true;
                            updated = true;
                        }
                        if (!existUser.image && user.image) {
                            existUser.image = user.image;
                            updated = true;
                        }
                        if (updated) {
                            await existUser.save();
                        }
                    }
                    
                    user.id = existUser._id.toString();
                    user.role = existUser.role || "user";
                    return true;
                } catch (error) {
                    console.error("OAuth signIn callback error:", error);
                    return false;
                }
            }
            return true;
        },

        async jwt({ token, user, trigger, session }) {
            if (user) {
                token.id = user.id;
                token.name = user.name;
                token.email = user.email;
                token.image = user.image;
                token.role = user.role || 'user';
            }
            if (trigger === "update" && session) {
                token = { ...token, ...session };
            }
            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.name = token.name;
                session.user.email = token.email;
                session.user.image = token.image as string;
                session.user.role = token.role as string;
            }
            return session;
        }
    },
    session: {
        strategy: 'jwt',
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },
    pages: {
        signIn: '/login',
        error: '/login',
        newUser: '/register'
    },
    secret: process.env.NEXTAUTH_SECRET || process.env.NEXT_AUTH_SECRET || "supportpilot_jwt_default_secret_key_32_chars_min",
};

export default authOptions;
