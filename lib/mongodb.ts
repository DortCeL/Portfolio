import { MongoClient, type Db } from "mongodb";

const connectionString = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || "portfolio";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function sharedClient() {
  if (!connectionString) return null;
  if (!global._mongoClientPromise) {
    const client = new MongoClient(connectionString, { maxPoolSize: 10 });
    global._mongoClientPromise = client.connect();
  }
  return global._mongoClientPromise;
}

export async function openPortfolioDatabase(): Promise<Db | null> {
  const connecting = sharedClient();
  if (!connecting) return null;
  const client = await connecting;
  return client.db(databaseName);
}

export function portfolioDatabaseIsConfigured() {
  return Boolean(connectionString);
}
