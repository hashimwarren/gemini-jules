import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import { users, sessions } from "@/db/schema";

export const auth = betterAuth({
  adapter: drizzleAdapter(db, {
    usersTable: users,
    sessionsTable: sessions,
  }),
  session: {
    strategy: "database",
  },
});