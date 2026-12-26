export function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function readString(
	body: Record<string, unknown>,
	field: string,
	maxLength: number,
	required = true,
): string | null {
	const value = body[field];

	if (value === undefined && !required) {
		return "";
	}

	if (typeof value !== "string") {
		return null;
	}

	const trimmed = value.trim();
	if ((required && !trimmed) || trimmed.length > maxLength) {
		return null;
	}

	return trimmed;
}

export function isValidEmail(email: string): boolean {
	return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
