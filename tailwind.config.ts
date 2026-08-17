import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",      // Museiac's own theme-color (dark navy)
        surface: "#16213a",  // slightly lifted panel navy
        line: "#26324d",     // hairline borders on dark
        paper: "#f6f7fb",    // off-white text on dark bg
        mute: "#93a1c2",     // muted slate-blue text
        signal: "#3ddc97",   // payout-green accent — "you keep 80%"
        signalDim: "#1f6b4c",
        royal: "#2547d1",    // royal blue — hero gradient + orbit accents
        electric: "#5b8cff", // brighter electric-blue highlight
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
