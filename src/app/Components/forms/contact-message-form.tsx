"use client";

import { useFormSubmission } from "./use-form-submission";

export default function ContactMessageForm() {
	const { status, handleSubmit } = useFormSubmission("/api/contact");

	return (
		<form className="support-form" onSubmit={handleSubmit}>
			<div className="field-row">
				<label>
					<span>Full name</span>
					<input type="text" name="name" placeholder="Your name" autoComplete="name" required />
				</label>
				<label>
					<span>Email</span>
					<input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
				</label>
			</div>

			<label>
				<span>Company</span>
				<input type="text" name="company" placeholder="Optional" autoComplete="organization" />
			</label>

			<label>
				<span>How can we help?</span>
				<textarea rows={6} name="message" placeholder="Tell us about your project, question, or concern..." required />
			</label>

			<button type="submit" className="primary-button submit-button" disabled={status.state === "pending"}>
				{status.state === "pending" ? "Sending…" : "Send Message"}
			</button>
			{status.message && (
				<p role="status" aria-live="polite">
					{status.message}
				</p>
			)}
		</form>
	);
}
