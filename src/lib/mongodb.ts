import "server-only";

import { MongoClient } from "mongodb";

declare global {
	var mongoClientPromise: Promise<MongoClient> | undefined;
}

export async function getDatabase() {
	const uri = process.env.MONGODB_URI;
	const databaseName = process.env.MONGODB_DB;

	if (!uri) {
		throw new Error("MONGODB_URI is not configured.");
	}

	if (!databaseName) {
		throw new Error("MONGODB_DB is not configured.");
	}

	globalThis.mongoClientPromise ??= new MongoClient(uri).connect();
	const client = await globalThis.mongoClientPromise;

	return client.db(databaseName);
}
