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

	if (!globalThis.mongoClientPromise) {
		const connectionPromise = new MongoClient(uri, {
			connectTimeoutMS: 8_000,
			serverSelectionTimeoutMS: 8_000,
			socketTimeoutMS: 10_000,
		})
			.connect()
			.catch((error: unknown) => {
				if (globalThis.mongoClientPromise === connectionPromise) {
					globalThis.mongoClientPromise = undefined;
				}
				throw error;
			});
		globalThis.mongoClientPromise = connectionPromise;
	}

	const client = await globalThis.mongoClientPromise;

	return client.db(databaseName);
}
