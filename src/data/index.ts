export const SITE_TITLE = "Sanjay S";
export const SITE_DESCRIPTION =
	"Sanjay S is an AI engineer building machine-learning products and interfaces, from 3D AI tutors to accessibility tools that help people communicate and move through the world.";
export const SITE_URL = "https://sanjayy22.pages.dev";
export const SITE_IMAGE = "/images/ogimage.png";
export const TWITTER_HANDLE = "@san_jayy22";
export const AUTHOR_NAME = "Sanjay S";
export const AUTHOR_JOB_TITLE = "AI Engineer";
export const AUTHOR_IMAGE = "/images/sanjay.png";
export const AUTHOR_EMAIL = "sanjai462004@gmail.com";

/** stable schema.org @id for the person entity */
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export interface MenuItem {
	label: string;
	url: string;
}

export const menuItems: MenuItem[] = [
	{
		label: "sanjay",
		url: "/",
	},
	{
		label: "writings",
		url: "/writings",
	},
	{
		label: "thoughts",
		url: "/thoughts",
	},
];

export const products = [
	{
		name: "AI Language Teacher",
		tagline: "3D language tutor in the browser",
		url: "https://github.com/sanjayy-22/r3f-ai-language-teacher",
		image: "/products/r3f.png",
	},
	{
		name: "Bridge Talk",
		tagline: "AI accessibility for deaf, mute & blind users",
		url: "https://github.com/sanjayy-22/gdg-hackathon-hyderabad",
		image: "/products/bridge.png",
	},
	{
		name: "RK Events",
		tagline: "AI-assisted event platform",
		url: "https://github.com/sanjayy-22/rk-events",
		image: "/products/rkevents.png",
	},
];

export const socialLinks = [
	{
		label: "github",
		name: "GitHub",
		url: "https://github.com/sanjayy-22/",
		me: true,
	},
	{
		label: "linkedin",
		name: "LinkedIn",
		url: "https://www.linkedin.com/in/sanjay-s-61a344217/",
		me: true,
	},
	{
		label: "@x",
		name: "X",
		url: "https://x.com/san_jayy22",
		me: true,
	},
	{
		label: "email",
		name: "Email",
		url: `mailto:${AUTHOR_EMAIL}`,
		me: false,
	},
];

/** home grid: each card is a coloured paper poster linking out */
export const works = [
	{
		name: "AI Language Teacher",
		poster: "AI\nTeacher",
		outcome: "3D language tutor in the browser",
		url: "https://github.com/sanjayy-22/r3f-ai-language-teacher",
		bg: "#6b4dff",
		fg: "#fff",
	},
	{
		name: "Bridge Talk",
		poster: "Bridge\nTalk",
		outcome: "AI accessibility for sign & speech",
		url: "https://github.com/sanjayy-22/gdg-hackathon-hyderabad",
		bg: "#1a9e55",
		fg: "#fff",
	},
	{
		name: "RK Events",
		poster: "RK\nEvents",
		outcome: "AI-assisted event platform",
		url: "https://github.com/sanjayy-22/rk-events",
		bg: "#2b59ff",
		fg: "#fff",
	},
	{
		name: "GitHub",
		poster: "GitHub",
		outcome: "More repos and experiments",
		url: "https://github.com/sanjayy-22/",
		bg: "#111",
		fg: "#fff",
	},
];

/** public profiles used in schema.org sameAs */
export const sameAs = socialLinks
	.filter((link) => link.me)
	.map((link) => link.url);
