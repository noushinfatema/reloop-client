import { betterAuth } from "better-auth";
import { MongoClient, ObjectId } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017");
const db = client.db(process.env.MONGODB_DB || "ReLoop");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    minPasswordLength: 6, maxPasswordLength: 128,
  },
  database: mongodbAdapter(db, { client }),
  plugins: [jwt()],
  session: {
    cookieCache: { enabled: true, strategy: "jwt", maxAge: 15 * 24 * 60 * 60 },
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user: any) => {
          // Sellers start pending; only an admin can approve them.
          try {
            const status = user.role === "seller" ? "pending" : "none";
            let _id: any = user.id;
            try { _id = new ObjectId(user.id); } catch {}
            await db.collection("user").updateOne({ _id }, { $set: { sellerStatus: status } });
          } catch {}
        },
      },
    },
  },
  ...(process.env.GOOGLE_CLIENT_ID
    ? {
        socialProviders: {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
            mapProfileToUser: () => ({ role: "user" }),
          },
        },
      }
    : {}),
  user: {
    additionalFields: {
      role: { type: ["user", "seller", "admin"], required: true, input: true, defaultValue: "user" },
      sellerStatus: { type: ["none", "pending", "approved", "rejected"], required: false, input: false, defaultValue: "none" },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      businessName: { type: "string", required: false, input: true },
      businessDescription: { type: "string", required: false, input: true },
      nidOrDocument: { type: "string", required: false, input: true },
      isBanned: { type: "boolean", required: false, input: false, defaultValue: false },
    },
  },
});
