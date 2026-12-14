import Link from "next/link";
import {
	AutomationIcon,
	FeatureIcon,
	WorkforceIcon,
	type SolutionFeatureIconName,
} from "../common/svgs";

const workforceFeatures = [
	["Performance insights", "insights"],
	["Secure team communication", "security"],
	["Employee achievements", "achievements"],
	["AI-powered workplace support", "ai"],
] satisfies [string, SolutionFeatureIconName][];

const businessAutomationFeatures = [
	["Workflow automation", "automation"],
	["AI task execution", "ai"],
	["Application control", "application"],
	["Process optimization", "optimization"],
] satisfies [string, SolutionFeatureIconName][];

export default function SolutionsPage() {
	return (
		<section className="solutions-page" aria-labelledby="solutions-title">
			<div className="solutions-hero">
				<p className="solutions-eyebrow">AURIX BUSINESS SOLUTIONS</p>
				<h1 id="solutions-title">Technology that moves businesses forward.</h1>
				<p className="solutions-subtitle">
					Intelligent Solutions for the Modern Enterprise
					{/* <br className="solutions-break" />  */}
				</p>
			</div>

			<div className="solutions-grid">
				<article className="solution-card">
					<div className="solution-main">
						<div className="solution-icon" aria-hidden="true"><AutomationIcon /></div>
						<div className="solution-content">
							<h2>Business Automation</h2>
							<p>Automate repetitive processes, connect applications and turn business tasks into reliable workflows.</p>
						</div>
					</div>
					<ul className="solution-features" aria-label="Business automation features">
						{businessAutomationFeatures.map(([label, type]) => (
							<li key={label}>
								<span className={`feature-symbol feature-${type}`}><FeatureIcon type={type} /></span>
								{label}
							</li>
						))}
					</ul>
					<Link href="/contact" className="solution-action">
						Explore solution <span aria-hidden="true">→</span>
					</Link>
				</article>

				<article className="solution-card">
					<div className="solution-main">
						<div className="solution-icon" aria-hidden="true"><WorkforceIcon /></div>
						<div className="solution-content">
							<h2>Workforce Intelligence</h2>
							<p>Understand work patterns, improve performance and create a better employee experience.</p>
						</div>
					</div>
					<ul className="solution-features" aria-label="Workforce intelligence features">
						{workforceFeatures.map(([label, type]) => (
							<li key={label}>
								<span className={`feature-symbol feature-${type}`}><FeatureIcon type={type} /></span>
								{label}
							</li>
						))}
					</ul>
					<Link href="/solutions/workforce-intelligence" className="solution-action">
						Explore solution <span aria-hidden="true">→</span>
					</Link>
				</article>
			</div>
		</section>
	);
}
