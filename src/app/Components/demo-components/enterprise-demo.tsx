const sessionTopics = [
	"Custom platform walk-through tailored to your organization's scale and needs",
	"Live demo of secure collaboration",
	"Integration and deployment roadmap for your environment",
	"Enterprise pricing, pilot structure, and ROI discussion",
];

export default function EnterpriseDemoPage() {
	return (
		<main className="enterprise-demo-page">
			<section className="enterprise-demo-layout" aria-labelledby="enterprise-demo-title">
				<div className="enterprise-demo-intro">
					<p className="enterprise-demo-eyebrow">Enterprise consultation</p>
					<h1 id="enterprise-demo-title">Schedule a Personalized Enterprise Demo</h1>
					<p className="enterprise-demo-lead">
						Discover how Aurix solutions can transform performance
						visibility, streamline workflows, and empower your teams.
					</p>

					<div className="enterprise-session-details">
						<h2>What to expect in your 30-minute live session:</h2>
						<ul>
							{sessionTopics.map((topic) => <li key={topic}>{topic}</li>)}
						</ul>
					</div>

					<aside className="enterprise-trust-card">
						<h2>Your session, focused on your team</h2>
						<p>
							Bring your priorities and questions. We’ll shape the walkthrough
							around your organization, workflows, and goals.
						</p>
						<div className="enterprise-trust-points">
							<span>Workforce visibility</span>
							<span>Secure collaboration</span>
							<span>Practical next steps</span>
						</div>
					</aside>
				</div>

				<div className="enterprise-booking-card">
					<div className="enterprise-booking-heading">
						<h2>Book Your Session</h2>
					</div>

					<form
						className="enterprise-booking-form"
						action="mailto:aurix.ai.2026@gmail.com"
						method="post"
						encType="text/plain"
					>
						<div className="enterprise-field-grid">
							<label className="enterprise-field">
								<span>Full Name</span>
								<input name="Full Name" type="text" placeholder="Your name" autoComplete="name" required />
							</label>
							<label className="enterprise-field">
								<span>Work Email</span>
								<input name="Work Email" type="email" placeholder="you@company.com" autoComplete="email" required />
							</label>
							<label className="enterprise-field">
								<span>Company Name</span>
								<input name="Company Name" type="text" placeholder="Your organization" autoComplete="organization" required />
							</label>
							<label className="enterprise-field">
								<span>Team Size</span>
								<select name="Team Size" defaultValue="" required>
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
								<select name="Solution" defaultValue="" required>
									<option value="" disabled>Select a solution</option>
									<option>Workforce Intelligence</option>
									<option>Business Automation</option>
								</select>
							</label>
						</div>

						<div className="enterprise-date-time">
							<label className="enterprise-field">
								<span>Preferred Date</span>
								<input name="Preferred Date" type="date" required />
							</label>
							<label className="enterprise-field enterprise-time-field">
								<span>Preferred Time</span>
								<input
									name="Preferred Time"
									type="time"
									step={60}
									defaultValue="13:00"
									required
								/>
							</label>
							<label className="enterprise-field">
								<span>Timezone</span>
								<select name="Timezone" defaultValue="IST (GMT+5:30)">
									<option>IST (GMT+5:30)</option>
									<option>UTC</option>
									<option>EST (GMT-5)</option>
									<option>PST (GMT-8)</option>
								</select>
							</label>
						</div>

						<button className="enterprise-submit" type="submit">
							Request Demo Time <span aria-hidden="true">→</span>
						</button>
						<p className="enterprise-form-note">
							This opens an email request to our team. Your session is confirmed
							once we reply.
						</p>
					</form>
				</div>
			</section>
		</main>
	);
}
