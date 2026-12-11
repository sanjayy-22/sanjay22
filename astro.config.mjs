import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { remarkOndine } from "ondine/remark";
import { remarkSlides } from "./src/utils/remark-slides.mjs";

// https://astro.build/config
export default defineConfig({
	site: "https://sanjayy22.pages.dev",
	trailingSlash: "never",
	redirects: {
		"/github": "https://github.com/sanjayy-22/",
		"/linkedin": "https://www.linkedin.com/in/sanjay-s-61a344217/",
		"/x": "https://x.com/san_jayy22",
		"/twitter": "https://x.com/san_jayy22",
	},
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [mdx()],
	markdown: {
		remarkPlugins: [
			[remarkOndine, { fontSize: 13, maxWidth: 528, padding: 12 }],
			remarkSlides,
		],
		shikiConfig: {
			themes: {
				light: "github-light",
				dark: "github-dark",
			},
			defaultColor: false,
		},
	},
	output: "static",
});
