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
			const responseText = await response.text();
			if (!responseText.trim()) {
				throw new Error(
					`The server returned an empty response (HTTP ${response.status}). Check the server logs.`,
				);
			}

			let result: unknown;
			try {
				result = JSON.parse(responseText);
			} catch {
				throw new Error(
					`The server returned a non-JSON response (HTTP ${response.status}). Check the server logs.`,
				);
			}

			const message =
				typeof result === "object" &&
				result !== null &&
				"message" in result &&
				typeof result.message === "string"
					? result.message
					: undefined;

			if (!response.ok) {
				throw new Error(message ?? `The request failed (HTTP ${response.status}).`);
			}

			if (!message) {
				throw new Error(
					`The server returned an unexpected response (HTTP ${response.status}). Check the server logs.`,
				);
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
