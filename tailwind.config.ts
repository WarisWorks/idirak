import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    // The admin dashboard has its own stylesheet (app/admin/admin.css) and
    // must not add utilities to the public site's CSS.
    "!./app/admin/**",
    "!./lib/admin/**",
  ],
  theme: {
    extend: {
      colors: {
        color: {
          1: "rgb(var(--accent-violet) / <alpha-value>)",
          2: "rgb(var(--accent-gold) / <alpha-value>)",
          3: "rgb(var(--accent-coral) / <alpha-value>)",
          4: "rgb(var(--accent-emerald) / <alpha-value>)",
          5: "rgb(var(--accent-blue) / <alpha-value>)",
          6: "rgb(var(--accent-pink) / <alpha-value>)",
        },
        stroke: {
          1: "rgb(var(--stroke-1) / <alpha-value>)",
        },
        n: {
          1: "rgb(var(--n-1) / <alpha-value>)",
          2: "rgb(var(--n-2) / <alpha-value>)",
          3: "rgb(var(--n-3) / <alpha-value>)",
          4: "rgb(var(--n-4) / <alpha-value>)",
          5: "rgb(var(--n-5) / <alpha-value>)",
          6: "rgb(var(--n-6) / <alpha-value>)",
          7: "rgb(var(--n-7) / <alpha-value>)",
          8: "rgb(var(--n-8) / <alpha-value>)",
          9: "rgb(var(--n-9) / <alpha-value>)",
          10: "rgb(var(--n-10) / <alpha-value>)",
          11: "rgb(var(--n-11) / <alpha-value>)",
          12: "rgb(var(--n-12) / <alpha-value>)",
          13: "rgb(var(--n-13) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-uyghur)", ...fontFamily.sans],
        uyghur: ["var(--font-uyghur)"],
        // The Uyghur face first: it only covers Arabic script (unicode-range), and
        // without it Uyghur labels in these fonts fall back to the device's font.
        code: ['"Noto Naskh Arabic"', "var(--font-code)"],
        grotesk: ['"Noto Naskh Arabic"', "var(--font-grotesk)"],
        mono: ['"Noto Naskh Arabic"', ...fontFamily.mono],
      },
      letterSpacing: {
        tagline: ".15em",
      },
      spacing: {
        0.25: "0.0625rem",
        7.5: "1.875rem",
        15: "3.75rem",
      },
      opacity: {
        15: ".15",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      transitionTimingFunction: {
        DEFAULT: "linear",
      },
      zIndex: {
        1: "1",
        2: "2",
        3: "3",
        4: "4",
        5: "5",
      },
      borderWidth: {
        DEFAULT: "0.0625rem",
      },
      backgroundImage: {
        "radial-gradient": "radial-gradient(var(--tw-gradient-stops))",
        "conic-gradient":
          "conic-gradient(from 225deg, #FFC876, #79FFF7, #9F53FF, #FF98E2, #FFC876)",
        "benefit-card-1": "url(/assets/benefits/card-1.svg)",
        "benefit-card-2": "url(/assets/benefits/card-2.svg)",
        "benefit-card-3": "url(/assets/benefits/card-3.svg)",
        "benefit-card-4": "url(/assets/benefits/card-4.svg)",
        "benefit-card-5": "url(/assets/benefits/card-5.svg)",
        "benefit-card-6": "url(/assets/benefits/card-6.svg)",
      },
    },
  },
  plugins: [
    plugin(function ({ addBase, addComponents, addUtilities }) {
      addBase({});
      addComponents({
        ".container": {
          "@apply max-w-[77.5rem] mx-auto px-5 md:px-10 lg:px-15 xl:max-w-[87.5rem]":
            {},
        },
        ".h1": {
          "@apply font-semibold text-[2.5rem] leading-[3.25rem] md:text-[2.75rem] md:leading-[3.75rem] lg:text-[3.25rem] lg:leading-[4.0625rem] xl:text-[3.75rem] xl:leading-[4.5rem]":
            {},
        },
        ".h2": {
          "@apply text-[1.75rem] leading-[2.5rem] md:text-[2rem] md:leading-[2.5rem] lg:text-[2.5rem] lg:leading-[3.5rem] xl:text-[3rem] xl:leading-tight":
            {},
        },
        ".h3": {
          "@apply text-[2rem] leading-normal md:text-[2.5rem]": {},
        },
        ".h4": {
          "@apply text-[2rem] leading-normal": {},
        },
        ".h5": {
          "@apply text-2xl leading-normal": {},
        },
        ".h6": {
          "@apply font-semibold text-lg leading-8": {},
        },
        ".body-1": {
          "@apply text-[0.875rem] leading-[1.5rem] md:text-[1rem] md:leading-[1.75rem] lg:text-[1.25rem] lg:leading-8":
            {},
        },
        ".body-2": {
          "@apply font-light text-[0.875rem] leading-6 md:text-base": {},
        },
        ".caption": {
          "@apply text-sm": {},
        },
        ".tagline": {
          "@apply font-grotesk font-light text-xs tracking-tagline uppercase":
            {},
        },
        ".quote": {
          "@apply font-code text-lg leading-normal": {},
        },
        ".button": {
          "@apply font-code text-xs font-bold uppercase tracking-wider": {},
        },
      });
      addUtilities({
        ".tap-highlight-color": {
          "-webkit-tap-highlight-color": "rgba(0, 0, 0, 0)",
        },
      });
    }),
  ],
};

export default config;
