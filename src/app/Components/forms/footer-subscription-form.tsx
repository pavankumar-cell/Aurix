"use client";

import { useFormSubmission } from "./use-form-submission";

export default function FooterSubscriptionForm() {
	const { status, handleSubmit } = useFormSubmission("/api/subscribers");

	return (
		<>
			<form className="flex overflow-hidden rounded-xl border border-white/10 bg-[#12162a]" onSubmit={handleSubmit}>
				<label htmlFor="footer-email" className="sr-only">Email address</label>
				<input
					id="footer-email"
					name="email"
					type="email"
					autoComplete="email"
					placeholder="Enter your email"
					required
					className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-[#7e879c]"
				/>
				<button
					type="submit"
					disabled={status.state === "pending"}
					className="bg-[#8b5cf6] px-5 font-semibold text-white transition-colors hover:bg-[#a855f7] disabled:cursor-wait disabled:opacity-60"
				>
					{status.state === "pending" ? "Subscribing…" : "Subscribe"}
				</button>
			</form>
			{status.message && (
				<p className="mt-3 text-sm text-[#bac4e5]" role="status" aria-live="polite">
					{status.message}
				</p>
			)}
		</>
	);
}
