import type { Metadata } from "next";
import WorkforceIntelligencePage from "../../Components/solutions-components/workforce-intelligence";

export const metadata: Metadata = {
	title: "Workforce Intelligence - AURIX",
	description:
		"Turn workforce activity signals into actionable insights with Aurix Workforce Intelligence, built for employees, managers, and leadership.",
};

export default function WorkforceIntelligenceRoute() {
	return <WorkforceIntelligencePage />;
}
