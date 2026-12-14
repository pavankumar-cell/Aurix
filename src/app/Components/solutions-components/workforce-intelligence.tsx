import Image from "next/image";
import Link from "next/link";
import { FeatureIcon, type SolutionFeatureIconName } from "../common/svgs";

const platformFeatures = [
	{
		title: "Performance & Focus",
		description:
			"Move from raw activity to actionable focus insights. Measure progress, prevent burnout, and understand performance.",
		icon: "insights",
	},
	{
		title: "Secure Collaboration",
		description:
			"Risk-aware internal messaging and file sharing. Secure communications without using personal messaging tools.",
		icon: "security",
	},
	{
		title: "Intelligent AI Query",
		description:
			'Let employees ask Aurix natural-language workplace questions like "What is our policy?" or "Reimbursement status".',
		icon: "ai",
	},
	{
		title: "Achievements & Growth",
		description:
			"Celebrate milestones, goals, and team accomplishments to encourage positive engagement and recognition.",
		icon: "achievements",
	},
] satisfies {
	title: string;
	description: string;
	icon: SolutionFeatureIconName;
}[];

const audienceGroups = [
	{
		title: "For employees",
		description:
			"Personal progress, productivity awareness, achievements & support.",
	},
	{
		title: "For managers",
		description:
			"Team insights, early bottleneck detection, coaching signals.",
	},
	{
		title: "For leadership",
		description:
			"Cross-team patterns, better visibility, data-driven decisions.",
	},
];

export default function WorkforceIntelligencePage() {
	return (
		<div className="workforce-page">
			<header className="workforce-header">
				<nav className="workforce-breadcrumb" aria-label="Breadcrumb">
					<Link href="/solutions">Solutions</Link>
					<span aria-hidden="true">&gt;</span>
					<span className="workforce-breadcrumb-active" aria-current="page">
						Workforce intelligence
					</span>
				</nav>
			</header>

			<section className="workforce-hero" aria-labelledby="workforce-title">
				<div className="workforce-hero-copy">
					<p className="workforce-eyebrow">
						AURIX FOR ENTERPRISE <span aria-hidden="true">·</span> WORKFORCE INTELLIGENCE
					</p>
					<h1 id="workforce-title">
						Understand How Work Happens. Improve Performance. Empower People.
					</h1>
					<p className="workforce-intro">
						Turn workforce activity signals into continuous intelligence. A
						unified platform for employees, managers, and leadership that drives
						operational growth while protecting trust.
					</p>
					<div className="workforce-hero-actions">
						<Link href="/enterprise-demo" className="workforce-button workforce-button-primary">
							Schedule Enterprise Demo <span aria-hidden="true">→</span>
						</Link>
						<a href="#workforce-capabilities" className="workforce-button workforce-button-secondary">
							Explore the Platform View
						</a>
					</div>
				</div>

				<div className="workforce-hero-art">
					<Image
						src="/workforce-intelligence-hero.png"
						alt="Aurix workforce intelligence dashboard showing focus analytics, team productivity, and secure work streams"
						width={1158}
						height={692}
						priority
						sizes="(max-width: 900px) 100vw, 52vw"
					/>
				</div>
			</section>

			<section
				className="workforce-capabilities"
				id="workforce-capabilities"
				aria-labelledby="workforce-capabilities-title"
			>
				<h2 id="workforce-capabilities-title">
					One Platform. Continuous Workforce Intelligence.
				</h2>
				<div className="workforce-feature-grid">
					{platformFeatures.map((feature) => (
						<article className="workforce-feature-card" key={feature.title}>
							<h3>
								<span className={`workforce-feature-icon feature-${feature.icon}`}>
									<FeatureIcon type={feature.icon} />
								</span>
								{feature.title}
							</h3>
							<p>{feature.description}</p>
						</article>
					))}
				</div>
			</section>

			<section className="workforce-audiences" aria-label="Built for every role">
				{audienceGroups.map((group) => (
					<div className="workforce-audience" key={group.title}>
						<h2>{group.title}</h2>
						<p>{group.description}</p>
					</div>
				))}
			</section>
		</div>
	);
}
