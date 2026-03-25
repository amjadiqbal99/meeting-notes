import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#122033",
        canvas: "#f4f7fb",
        line: "#d9e2ec",
        accent: "#1f6feb",
        mint: "#dff7ea",
        amber: "#fff2d6",
      },
      boxShadow: {
        panel: "0 18px 45px -24px rgba(15, 23, 42, 0.25)",
      },
      backgroundImage: {
        "soft-grid":
          "radial-gradient(circle at 1px 1px, rgba(18, 32, 51, 0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
