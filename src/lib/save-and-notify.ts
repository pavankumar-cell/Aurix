import "server-only";

import type { Document } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import { sendOwnerEmail } from "@/lib/owner-email";

export async function saveAndNotify({
	collectionName,
	document,
	subject,
	text,
	replyTo,
	successMessage,
}: {
	collectionName: string;
	document: Document;
	subject: string;
	text: string;
	replyTo: string;
	successMessage: string;
}) {
	const database = await getDatabase();
	const collection = database.collection(collectionName);
	const result = await collection.insertOne({
		...document,
		createdAt: new Date(),
		notificationStatus: "pending",
	});

	try {
		await sendOwnerEmail({ subject, text, replyTo });
	} catch (error) {
		console.error(`Could not send notification for ${collectionName} submission.`, error);
		try {
			await collection.updateOne(
				{ _id: result.insertedId },
				{ $set: { notificationStatus: "failed" } },
			);
		} catch (updateError) {
			console.error(`Could not update notification status for ${collectionName} submission.`, updateError);
		}

		return Response.json(
			{ message: "Your information was saved, but the email notification could not be sent." },
			{ status: 502 },
		);
	}

	try {
		await collection.updateOne(
			{ _id: result.insertedId },
			{ $set: { notificationStatus: "sent" } },
		);
	} catch (error) {
		console.error(`Could not update notification status for ${collectionName} submission.`, error);
	}

	return Response.json({ message: successMessage });
}
