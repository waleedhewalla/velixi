import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        // Brand tokens — spec §7.1
        brand: {
          navy: "#1F3864",
          "navy-dark": "#142647",
          "navy-deep": "#0D1A33",
          teal: "#2CA6A4",
          "teal-dark": "#1F7D7B",
          orange: "#E97730",
          // Contrast-safe variants (WCAG AA 4.5:1): *-dark on light backgrounds,
          // *-light on navy backgrounds. Keep the base tokens for large display text and fills.
          "orange-dark": "#B8541A",
          "orange-deep": "#9E4715",
          "orange-light": "#F8A66A",
          "teal-light": "#5CC8C6",
          purple: "#534AB7",
          green: "#3B6D11",
          red: "#BF2612",
          amber: "#E67E22",
          "amber-dark": "#9A4A0B",
        },
        // Dark "black-blue" surfaces.
        surface: {
          base: "#0A1220",
          subtle: "#0D1726",
          muted: "#1A2740",
          dark: "#070D18",
        },
        // Text on bright orange fills (buttons, badges, step numbers).
        ink: "#0A1220",
        // Signal blue: data, labels and the "machine" side of the brand (orange = action).
        signal: "#7FB2FF",
        // shadcn/ui semantic tokens
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
      },
      /*
       * Dark black-blue theme: the brand tokens keep their names, but each utility
       * gets the value that reads correctly on the dark surfaces. "navy" text becomes the
       * heading colour, "navy" backgrounds become raised dark panels, and the
       * teal/orange text accents become the bright orange used for links and
       * labels; orange fills carry ink (navy) text. Every pair here is ≥ 4.5:1 on the page and card backgrounds.
       */
      textColor: {
        brand: {
          navy: "#F3F6FA",
          "navy-dark": "#FFFFFF",
          "navy-deep": "#FFFFFF",
          teal: "#FF9A40",
          "teal-dark": "#FFA053",
          "teal-light": "#FFB46E",
          orange: "#FF9A40",
          "orange-dark": "#FFA053",
          "orange-deep": "#FFA053",
          "orange-light": "#FFB46E",
          red: "#FF8A7A",
          green: "#6FD69A",
          purple: "#B9B3FF",
          amber: "#FFC266",
          "amber-dark": "#FFC266",
        },
      },
      backgroundColor: {
        brand: {
          navy: "#16233A",
          "navy-dark": "#1C2B45",
          "navy-deep": "#070D18",
          teal: "#F7923A",
          "teal-dark": "#F7923A",
          orange: "#F7923A",
          "orange-dark": "#F7923A",
          "orange-deep": "#FFA053",
        },
      },
      borderColor: {
        brand: {
          navy: "rgb(255 255 255 / 0.22)",
          teal: "#F7923A",
          "teal-dark": "#F7923A",
          orange: "#F7923A",
          "orange-dark": "#F7923A",
        },
      },
      fontFamily: {
        sans: ["var(--font-text)", "var(--font-arabic)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-arabic)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "var(--font-arabic)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};

export default config;
