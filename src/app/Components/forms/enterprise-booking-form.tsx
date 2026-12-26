"use client";

import { useFormSubmission } from "./use-form-submission";

export default function EnterpriseBookingForm() {
	const { status, handleSubmit } = useFormSubmission("/api/demo");

	return (
		<form className="enterprise-booking-form" onSubmit={handleSubmit}>
			<div className="enterprise-field-grid">
				<label className="enterprise-field">
					<span>Full Name</span>
					<input name="name" type="text" placeholder="Your name" autoComplete="name" required />
				</label>
				<label className="enterprise-field">
					<span>Work Email</span>
					<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
				</label>
				<label className="enterprise-field">
					<span>Company Name</span>
					<input name="company" type="text" placeholder="Your organization" autoComplete="organization" required />
				</label>
				<label className="enterprise-field">
					<span>Team Size</span>
					<select name="teamSize" defaultValue="" required>
						<option value="" disabled>Select team size</option>
						<option>1–49 employees</option>
						<option>50–199 employees</option>
						<option>200–499 employees</option>
						<option>500–2,500 employees</option>
						<option>2,500+ employees</option>
					</select>
				</label>
				<label className="enterprise-field">
					<span>Solution</span>
					<select name="solution" defaultValue="" required>
						<option value="" disabled>Select a solution</option>
						<option>Workforce Intelligence</option>
						<option>Business Automation</option>
					</select>
				</label>
			</div>

			<div className="enterprise-date-time">
				<label className="enterprise-field">
					<span>Preferred Date</span>
					<input name="preferredDate" type="date" required />
				</label>
				<label className="enterprise-field enterprise-time-field">
					<span>Preferred Time</span>
					<input name="preferredTime" type="time" step={60} defaultValue="13:00" required />
				</label>
				<label className="enterprise-field">
					<span>Timezone</span>
					<select name="timezone" defaultValue="IST (GMT+5:30)">
						<option>IST (GMT+5:30)</option>
						<option>UTC</option>
						<option>EST (GMT-5)</option>
						<option>PST (GMT-8)</option>
					</select>
				</label>
			</div>

			<button className="enterprise-submit" type="submit" disabled={status.state === "pending"}>
				{status.state === "pending" ? "Sending request…" : <>Request Demo Time <span aria-hidden="true">→</span></>}
			</button>
			<p className="enterprise-form-note" role="status" aria-live="polite">
				{status.message || "Your request will be emailed to our team. Your session is confirmed once we reply."}
			</p>
		</form>
	);
}
