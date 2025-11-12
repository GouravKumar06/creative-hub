module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(220, 5%, 25%)",
        input: "hsl(220, 5%, 25%)",
        ring: "hsl(185, 80%, 60%)",
        background: "hsl(230, 40%, 7%)",
        foreground: "hsl(210, 10%, 96%)",
        primary: {
          DEFAULT: "hsl(215, 100%, 50%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(215, 100%, 40%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        tertiary: {
          DEFAULT: "hsl(185, 80%, 60%)",
          foreground: "hsl(230, 40%, 7%)",
        },
        accent: {
          DEFAULT: "hsl(185, 80%, 60%)",
          foreground: "hsl(230, 40%, 7%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        success: {
          DEFAULT: "hsl(160, 60%, 45%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        warning: {
          DEFAULT: "hsl(35, 100%, 50%)",
          foreground: "hsl(230, 40%, 7%)",
        },
        muted: {
          DEFAULT: "hsl(220, 5%, 19%)",
          foreground: "hsl(220, 8%, 75%)",
        },
        popover: {
          DEFAULT: "hsla(230, 40%, 15%, 0.95)",
          foreground: "hsl(210, 10%, 96%)",
        },
        card: {
          DEFAULT: "hsla(230, 40%, 15%, 0.6)",
          foreground: "hsl(210, 10%, 96%)",
        },
        neutral: {
          50: "hsl(220, 10%, 98%)",
          100: "hsl(220, 10%, 90%)",
          200: "hsl(220, 8%, 75%)",
          300: "hsl(220, 7%, 60%)",
          400: "hsl(220, 6%, 45%)",
          500: "hsl(220, 5%, 35%)",
          600: "hsl(220, 5%, 25%)",
          700: "hsl(220, 5%, 19%)",
          800: "hsl(230, 5%, 13%)",
          900: "hsl(230, 5%, 8%)",
        },
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ['"Fira Code"', "monospace"],
      },
      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px",
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, hsl(215, 100%, 50%), hsl(185, 80%, 60%))',
        'gradient-2': 'linear-gradient(180deg, hsl(230, 40%, 10%), hsl(230, 40%, 6%))',
        'button-border-gradient': 'linear-gradient(135deg, hsla(185, 80%, 60%, 0.8), hsla(215, 100%, 50%, 0.8))',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px hsla(185, 80%, 60%, 0.5)',
        'glow-primary': '0 0 20px hsla(215, 100%, 50%, 0.5)',
        'inner-glow': 'inset 0 0 16px hsla(215, 100%, 50%, 0.5)',
      },
      backdropBlur: {
        'glass': '40px',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
