import { MongoServerError } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import { isRecord, isValidEmail, readString } from "@/lib/submission-validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
	const body: unknown = await request.json().catch(() => null);
	if (!isRecord(body)) {
		return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
	}

	const email = readString(body, "email", 254)?.toLowerCase();
	if (!email || !isValidEmail(email)) {
		return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
	}

	try {
		const subscribers = (await getDatabase()).collection("subscribers");
		await subscribers.createIndex({ email: 1 }, { unique: true });
		await subscribers.insertOne({ email, createdAt: new Date() });
		return Response.json({ message: "Thanks for subscribing!" });
	} catch (error) {
		if (error instanceof MongoServerError && error.code === 11000) {
			return Response.json({ message: "This email is already subscribed." }, { status: 409 });
		}

		console.error("Could not save newsletter subscription.", error);
		return Response.json(
			{ message: "Subscription could not be saved right now. Please try again later." },
			{ status: 500 },
		);
	}
}
