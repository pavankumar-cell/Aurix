"use client";

import { useState, type FormEvent } from "react";

type SubmissionStatus = {
	state: "idle" | "pending" | "success" | "error";
	message: string;
};

export function useFormSubmission(endpoint: string) {
	const [status, setStatus] = useState<SubmissionStatus>({ state: "idle", message: "" });

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		const data = Object.fromEntries(new FormData(form).entries());
		setStatus({ state: "pending", message: "" });

		try {
			const response = await fetch(endpoint, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(data),
			});
			const result: unknown = await response.json();
			const message =
				typeof result === "object" &&
				result !== null &&
				"message" in result &&
				typeof result.message === "string"
					? result.message
					: "The request could not be completed.";

			if (!response.ok) {
				throw new Error(message);
			}

			form.reset();
			setStatus({ state: "success", message });
		} catch (error) {
			setStatus({
				state: "error",
				message: error instanceof Error ? error.message : "The request could not be completed.",
			});
		}
	}

	return { status, handleSubmit };
}
