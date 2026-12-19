export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Times New Roman"', "Times", "Georgia", "serif"],
        display: ['"Times New Roman"', "Times", "Georgia", "serif"],
        serif: ['"Times New Roman"', "Times", "Georgia", "serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#234E34",
          light: "#3B7A4D",
          dark: "#183724",
          soft: "#4E8259",
        },
        sage: {
          50: "#F2F7F1",
          100: "#E1ECE0",
          200: "#C8DBC5",
          300: "#A5C2A2",
          400: "#7DA379",
          500: "#587F56",
          600: "#426341",
          700: "#324C31",
          800: "#243723",
          900: "#172517",
        },
        eucalyptus: {
          DEFAULT: "#6E9472",
          light: "#BBD0BA",
          muted: "#456B49",
        },
        accent: {
          DEFAULT: "#B87A3D",
          soft: "#F6EDE2",
        },
        clay: {
          DEFAULT: "#A84A3E",
          soft: "#F8EAE8",
        },
        river: {
          DEFAULT: "#45727B",
          soft: "#E7F0F2",
        },
      },
      borderRadius: {
        "2xl": "1.125rem",
        "3xl": "1.5rem",
        "4xl": "1.875rem",
      },
      boxShadow: {
        glass:
          "0 12px 34px -12px rgba(24, 55, 36, 0.16), 0 2px 6px rgba(24, 55, 36, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.88)",
        "glass-hover":
          "0 18px 42px -14px rgba(24, 55, 36, 0.22), 0 4px 10px rgba(24, 55, 36, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.94)",
        "glass-nav":
          "0 8px 30px -12px rgba(24, 55, 36, 0.18), inset 0 -1px 0 rgba(255, 255, 255, 0.72)",
        "btn-forest":
          "0 8px 20px -8px rgba(35, 78, 52, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
      },
    },
  },
  plugins: [],
};
