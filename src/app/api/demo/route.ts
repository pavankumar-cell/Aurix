import { saveAndNotify } from "@/lib/save-and-notify";
import { isRecord, isValidEmail, readString } from "@/lib/submission-validation";

export const runtime = "nodejs";

const teamSizes = [
	"1–49 employees",
	"50–199 employees",
	"200–499 employees",
	"500–2,500 employees",
	"2,500+ employees",
];
const solutions = ["Workforce Intelligence", "Business Automation"];
const timezones = ["IST (GMT+5:30)", "UTC", "EST (GMT-5)", "PST (GMT-8)"];

function isDate(value: string): boolean {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
		return false;
	}

	const parsed = new Date(`${value}T00:00:00.000Z`);
	return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
	const body: unknown = await request.json().catch(() => null);
	if (!isRecord(body)) {
		return Response.json({ message: "Please check the form and try again." }, { status: 400 });
	}

	const name = readString(body, "name", 120);
	const email = readString(body, "email", 254)?.toLowerCase();
	const company = readString(body, "company", 160);
	const teamSize = readString(body, "teamSize", 40);
	const solution = readString(body, "solution", 80);
	const preferredDate = readString(body, "preferredDate", 10);
	const preferredTime = readString(body, "preferredTime", 5);
	const timezone = readString(body, "timezone", 40);

	if (
		!name ||
		!email ||
		!isValidEmail(email) ||
		!company ||
		!teamSize ||
		!teamSizes.includes(teamSize) ||
		!solution ||
		!solutions.includes(solution) ||
		!preferredDate ||
		!isDate(preferredDate) ||
		!preferredTime ||
		!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(preferredTime) ||
		!timezone ||
		!timezones.includes(timezone)
	) {
		return Response.json({ message: "Please complete the form with valid information." }, { status: 400 });
	}

	try {
		return await saveAndNotify({
			collectionName: "demo",
			document: { name, email, company, teamSize, solution, preferredDate, preferredTime, timezone },
			subject: solution,
			text: [
				`Name: ${name}`,
				`Work email: ${email}`,
				`Company: ${company}`,
				`Team size: ${teamSize}`,
				`Preferred date: ${preferredDate}`,
				`Preferred time: ${preferredTime}`,
				`Timezone: ${timezone}`,
			].join("\n"),
			replyTo: email,
			successMessage: "Your demo request was sent. The Aurix team will confirm the session by email.",
		});
	} catch (error) {
		console.error("Could not save enterprise demo request.", error);
		return Response.json(
			{ message: "Your demo request could not be sent right now. Please try again later." },
			{ status: 500 },
		);
	}
}
