import { saveAndNotify } from "@/lib/save-and-notify";
import { isRecord, isValidEmail, readString } from "@/lib/submission-validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
	const body: unknown = await request.json().catch(() => null);
	if (!isRecord(body)) {
		return Response.json({ message: "Please check the form and try again." }, { status: 400 });
	}

	const name = readString(body, "name", 120);
	const email = readString(body, "email", 254)?.toLowerCase();
	const company = readString(body, "company", 160, false);
	const message = readString(body, "message", 5000);

	if (!name || !email || !isValidEmail(email) || company === null || !message) {
		return Response.json({ message: "Please complete the form with valid information." }, { status: 400 });
	}

	try {
		return await saveAndNotify({
			collectionName: "Contacted",
			document: { name, email, company, message },
			subject: "Help",
			text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\n\nMessage:\n${message}`,
			replyTo: email,
			successMessage: "Your message was sent. The Aurix team will get back to you.",
		});
	} catch (error) {
		console.error("Could not save contact form submission.", error);
		return Response.json(
			{ message: "Your message could not be sent right now. Please try again later." },
			{ status: 500 },
		);
	}
}
