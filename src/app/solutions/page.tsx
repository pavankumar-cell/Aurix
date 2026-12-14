import type { Metadata } from "next";
import SolutionsPage from "../Components/solutions-components/solutions-page";

export const metadata: Metadata = {
	title: "Solutions - AURIX",
	description:
		"Explore Aurix enterprise solutions for business automation and workforce intelligence.",
};

export default function SolutionsRoute() {
	return <SolutionsPage />;
}
