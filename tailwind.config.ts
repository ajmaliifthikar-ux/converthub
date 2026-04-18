import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: "#e94560",
        dark: "#0a0a0a",
        surface: "#111111",
      },
    },
  },
  plugins: [],
};
export default config;
