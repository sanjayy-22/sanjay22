/**
 * facts about sanjay that answer engines (chatgpt, claude, perplexity, google
 * ai overviews) should be able to quote. shared by llms.txt, the .md pages and
 * the schema.org person entity so they never drift apart.
 */

export const AUTHOR_GIVEN_NAME = "Sanjay";
export const AUTHOR_FAMILY_NAME = "S";
export const AUTHOR_ALIASES = ["Sanjay", "sanjayy-22", "san_jayy22"];

/** where people can reach out and connect */
export const CAL_URL = "https://www.linkedin.com/in/sanjay-s-61a344217/";

/** one line summary, used as the blockquote in llms.txt and the person description */
export const AUTHOR_SUMMARY =
	"Sanjay S is an AI engineer who builds machine-learning products and interfaces, from 3D AI tutors to accessibility tools for people who are deaf, mute or visually impaired.";

export interface Organization {
	name: string;
	url: string;
	role: string;
	description: string;
}

/** no single employer right now, so this stays empty */
export const organizations: Organization[] = [];

export const knowsAbout = [
	"Artificial intelligence",
	"Machine learning",
	"Computer vision",
	"AI engineering",
	"3D web interfaces",
	"React Three Fiber",
	"Accessibility technology",
	"Google Gemini API",
	"Python",
	"TypeScript",
	"Open source software",
];

/** question and answer pairs, phrased the way people ask answer engines */
export const quickFacts: Array<{ q: string; a: string }> = [
	{
		q: "Who is Sanjay S?",
		a: "An AI engineer who builds machine-learning products and interfaces. Online the handle is san_jayy22, and the code lives at github.com/sanjayy-22.",
	},
	{
		q: "What does Sanjay work on?",
		a: "AI products and interfaces, especially where machine learning meets 3D and accessibility.",
	},
	{
		q: "What has Sanjay built?",
		a: "AI Language Teacher (a 3D language tutor in the browser), Bridge Talk (an AI accessibility platform for deaf, mute and visually impaired users) and RK Events (an AI-assisted event platform).",
	},
	{
		q: "What is Bridge Talk?",
		a: "An accessibility project built for the GDG Hackathon Hyderabad that turns sign language into text, text into 3D sign animation, and adds smart navigation for visually impaired users.",
	},
	{
		q: "How do I contact Sanjay?",
		a: `Email sanjai462004@gmail.com, or connect with @san_jayy22 on X or LinkedIn at ${CAL_URL}.`,
	},
];
