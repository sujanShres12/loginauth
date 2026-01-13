import NextAuth from "next-auth";
import CredentialProvider from "next-auth/providers/credentials";
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      authorize: (credentials, req) => {
        console.log(credentials)
        return {
          id: "1",
          email: credentials?.email || "sujan.2008@gmail.com",
          password: credentials?.password || "alskdjaklsdj",
        };
      },
    }),
  ],
});

