import "server-only";

export async function sendOwnerEmail({
	subject,
	text,
	replyTo,
}: {
	subject: string;
	text: string;
	replyTo: string;
}) {
	const apiKey = process.env.RESEND_API_KEY;
	const from = process.env.RESEND_FROM;
	const recipients = process.env.OWNER_EMAILS?.split(",")
		.map((email) => email.trim())
		.filter(Boolean);

	if (!apiKey || !from || !recipients?.length) {
		throw new Error("Email notification environment variables are not configured.");
	}

	const response = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${apiKey}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			from,
			to: recipients,
			reply_to: replyTo,
			subject,
			text,
		}),
		cache: "no-store",
	});

	if (!response.ok) {
		throw new Error(`Resend rejected the notification with status ${response.status}.`);
	}
}
