import type { Metadata } from "next";
import EnterpriseDemoPage from "../Components/demo-components/enterprise-demo";

export const metadata: Metadata = {
	title: "Schedule an Enterprise Demo - AURIX",
	description:
		"Choose a time to meet with the Aurix team and explore Workforce Intelligence for your organization.",
};

export default function EnterpriseDemoRoute() {
	return <EnterpriseDemoPage />;
}
