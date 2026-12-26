import EnterpriseBookingForm from "../forms/enterprise-booking-form";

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

					<EnterpriseBookingForm />
				</div>
			</section>
		</main>
	);
}
