/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // RTFCT.NET definitive palette (July 2026). Prague tokens are remapped
        // onto this palette so legacy `prague-*` utilities inherit it globally.
        institutional: "#1A1A1A",
        gold: "#C9A227",
        bronze: "#C9A227",
        "bronze-deep": "#C9A227",
        // Spec palette tokens.
        void: "#050505",
        "rtfct-gold": "#C9A227",
        "rtfct-orange": "#CC5500",
        "rtfct-lime": "#8AFF00",
        "warm-white": "#F0F0F0",
        "card-ink": "#0A0A1A",
        hairline: "#1A1A1A",
        prague: {
          obsidian: "#050505",
          slate: "#1A1A1A",
          gold: "#C9A227",
          bone: "#FFFFFF",
          bronze: "#C9A227",
          "bronze-deep": "#C9A227",
        },
      },
      fontFamily: {
        // Montserrat-only typography (all display/body/meta collapse to one family).
        montserrat: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        sans: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        display: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        body: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        meta: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        mono: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
      },
      spacing: {
        "top-frame": "96px",
        "bottom-frame": "120px",
        "left-frame": "240px",
        "right-frame": "72px",
      },
    },
  },
  plugins: [],
}