import { betterAuth } from "better-auth";
import { MongoClient, ObjectId } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

// Serverless-safe auth factory.
//
// On Vercel each function invocation may run in a fresh/frozen container.
// A module-scope MongoClient goes stale between invocations
// ("MongoTopologyClosedError: Topology is closed" on every DB-backed auth
// route), because the adapter never reconnects a closed client. So callers
// create a short-lived client per request via createAuth() and close it
// afterwards. Locally (long-lived dev server) this behaves identically.
function buildAuth(db: any, client: MongoClient) {
  return betterAuth({
    // Accept the production domain, localhost, and any Vercel deployment
    // (preview URLs are unique per build and otherwise fail with
    // "Invalid origin" even though the app itself is unchanged).
    trustedOrigins: (request?: Request) => {
      const origins: (string | undefined)[] = [
        process.env.BETTER_AUTH_URL,
        process.env.NEXT_PUBLIC_BASE_URL,
        "https://reloop-frontend-eta.vercel.app",
        "http://localhost:3000",
      ];
      try {
        const origin = request?.headers.get("origin");
        if (origin) {
          const host = new URL(origin).hostname;
          if (host.endsWith(".vercel.app") || host === "localhost" || host === "127.0.0.1") origins.push(origin);
        }
      } catch {}
      return origins.filter(Boolean) as string[];
    },
    emailAndPassword: {
      enabled: true,
      autoSignIn: false,
      minPasswordLength: 6,
      maxPasswordLength: 128,
    },
    // transaction:false — per-request clients in serverless shouldn't rely on
    // long-lived transaction sessions; standard adapter operations are unaffected.
    database: mongodbAdapter(db, { client, transaction: false }),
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
}

export async function createAuth() {
  const client = new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017", {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 8000,
  });
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || "ReLoop");
  return {
    auth: buildAuth(db, client),
    close: () => client.close().catch(() => {}),
  };
}
