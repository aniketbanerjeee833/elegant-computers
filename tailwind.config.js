// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   blocklist: ["overline"],
//   content: ["./src/**/*.{js,jsx}"],
//   darkMode: "class",
//   theme: {
//     container: { center: true, padding: "1.5rem", screens: { "2xl": "1280px" } },
//     extend: {
//       colors: {
//         border: "hsl(var(--border))",
//         input: "hsl(var(--input))",
//         ring: "hsl(var(--ring))",
//         background: "hsl(var(--background))",
//         foreground: "hsl(var(--foreground))",
//         primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
//         secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
//         destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
//         muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
//         accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
//         popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
//         card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
//         obsidian: "#080B10",
//         abyss: "#0E131F",
//         panel: "#131A2B",
//         stone: {
//           50: "#F4F6FB",
//           100: "#E9EDF6",
//           200: "#D3DAE9",
//         },
//         electric: {
//           DEFAULT: "#00F0FF",
//           soft: "#7DF7FF",
//           deep: "#0066FF",
//           glow: "rgba(0, 240, 255, 0.22)",
//         },
//         volt: "#0066FF",
//         signal: "#FFB800",
//         ink: "#0F172A",
//       },
//       fontFamily: {
//         display: ["var(--font-display)", "sans-serif"],
//         sans: ["var(--font-sans)", "system-ui", "sans-serif"],
//         mono: ["Courier New", "monospace"],
//       },
//       letterSpacing: {
//         tightest: "-0.04em",
//         wider2: "0.22em",
//       },
//       keyframes: {
//         marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
//         "pulse-ring": {
//           "0%": { transform: "scale(1)", opacity: "0.6" },
//           "100%": { transform: "scale(1.9)", opacity: "0" },
//         },
//         float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
//         "spin-slow": { to: { transform: "rotate(360deg)" } },
//       },
//       animation: {
//         marquee: "marquee 46s linear infinite",
//         "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
//         float: "float 6s ease-in-out infinite",
//         "spin-slow": "spin-slow 22s linear infinite",
//       },
//       boxShadow: {
//         glow: "0 0 40px rgba(0, 240, 255, 0.25)",
//         "glow-sm": "0 0 18px rgba(0, 240, 255, 0.35)",
//         card: "0 24px 60px -24px rgba(0, 0, 0, 0.55)",
//       },
//       backgroundImage: {
//         "accent-gradient": "linear-gradient(135deg, #00F0FF 0%, #0066FF 100%)",
//         blueprint:
//           "linear-gradient(rgba(0,240,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.045) 1px, transparent 1px)",
//       },
//     },
//   },
//   // plugins: [require("tailwindcss-animate")],
// };
/** @type {import('tailwindcss').Config} */
module.exports = {
  blocklist: ["overline"],
};