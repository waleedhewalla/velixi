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
        // Dark, warm "night" surfaces (makkook-inspired theme).
        surface: {
          base: "#151212",
          subtle: "#1A1616",
          muted: "#2A2524",
          dark: "#0F0C0C",
        },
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
       * Dark theme: the brand tokens keep their names, but each utility gets the
       * value that reads correctly on the dark surfaces. "navy" text becomes the
       * heading colour, "navy" backgrounds become raised dark panels, and the
       * teal/orange text accents become the bright orange used for links and
       * labels. Every pair here is ≥ 4.5:1 on the page and card backgrounds.
       */
      textColor: {
        brand: {
          navy: "#F5F1ED",
          "navy-dark": "#FFFFFF",
          "navy-deep": "#FFFFFF",
          teal: "#FF7A33",
          "teal-dark": "#FF8A4C",
          "teal-light": "#FFB07F",
          orange: "#FF7A33",
          "orange-dark": "#FF8A4C",
          "orange-deep": "#FF8A4C",
          "orange-light": "#FFA36B",
          red: "#FF7A6B",
          green: "#6FD69A",
          purple: "#B9B3FF",
          amber: "#FFB561",
          "amber-dark": "#FFB561",
        },
      },
      backgroundColor: {
        brand: {
          navy: "#221D1C",
          "navy-dark": "#2B2524",
          "navy-deep": "#110E0E",
          teal: "#E35D17",
          "teal-dark": "#CC4600",
          orange: "#E35D17",
          "orange-dark": "#CC4600",
          "orange-deep": "#B03C00",
        },
      },
      borderColor: {
        brand: {
          navy: "rgb(255 255 255 / 0.22)",
          teal: "#F26B1D",
          "teal-dark": "#F26B1D",
          orange: "#F26B1D",
          "orange-dark": "#F26B1D",
        },
      },
      fontFamily: {
        sans: ["var(--font-readex)", "system-ui", "sans-serif"],
        arabic: ["var(--font-readex)", "system-ui", "sans-serif"],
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
