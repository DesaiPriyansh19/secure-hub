/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", // gray-200
        input: "var(--color-input)", // white
        ring: "var(--color-ring)", // blue-500
        background: "var(--color-background)", // clean-canvas
        foreground: "var(--color-foreground)", // text-primary
        primary: {
          DEFAULT: "var(--color-primary)", // trustworthy-foundation
          foreground: "var(--color-primary-foreground)", // white
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", // supporting-depth
          foreground: "var(--color-secondary-foreground)", // white
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", // helpful-concern
          foreground: "var(--color-destructive-foreground)", // white
        },
        muted: {
          DEFAULT: "var(--color-muted)", // subtle-elevation
          foreground: "var(--color-muted-foreground)", // text-secondary
        },
        accent: {
          DEFAULT: "var(--color-accent)", // security-confidence
          foreground: "var(--color-accent-foreground)", // white
        },
        popover: {
          DEFAULT: "var(--color-popover)", // white
          foreground: "var(--color-popover-foreground)", // text-primary
        },
        card: {
          DEFAULT: "var(--color-card)", // white
          foreground: "var(--color-card-foreground)", // text-primary
        },
        success: {
          DEFAULT: "var(--color-success)", // security-confidence
          foreground: "var(--color-success-foreground)", // white
        },
        warning: {
          DEFAULT: "var(--color-warning)", // urgency-attention
          foreground: "var(--color-warning-foreground)", // white
        },
        error: {
          DEFAULT: "var(--color-error)", // helpful-concern
          foreground: "var(--color-error-foreground)", // white
        },
        // Brand-specific colors
        'conversion-accent': "var(--color-conversion-accent)", // confident-blue
        'trust-builder': "var(--color-trust-builder)", // security-green
        'authority-black': "var(--color-authority-black)", // slate-900
        'professional-gray': "var(--color-professional-gray)", // slate-500
        'clean-slate': "var(--color-clean-slate)", // slate-50
        'urgent-red': "var(--color-urgent-red)", // red-600
      },
      borderRadius: {
        lg: "var(--radius)", // 8px
        md: "calc(var(--radius) - 2px)", // 6px
        sm: "calc(var(--radius) - 4px)", // 4px
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      spacing: {
        'xs': 'var(--spacing-xs)', // 8px
        'sm': 'var(--spacing-sm)', // 12px
        'md': 'var(--spacing-md)', // 20px
        'lg': 'var(--spacing-lg)', // 32px
        'xl': 'var(--spacing-xl)', // 52px
      },
      boxShadow: {
        'enterprise': 'var(--shadow-sm)', // 0 1px 3px rgba(0,0,0,0.1)
        'enterprise-lg': 'var(--shadow-md)', // 0 4px 12px rgba(0,0,0,0.15)
        'enterprise-xl': 'var(--shadow-lg)', // 0 20px 25px -5px rgba(0,0,0,0.1)
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-security": "pulse 2s infinite ease-in-out",
        "slide-in-right": "slideInRight 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
        "fade-in-up": "fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "slideInRight": {
          from: { transform: "translateX(100px)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        "fadeInUp": {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
      transitionTimingFunction: {
        'enterprise': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        'fast': '300ms',
        'smooth': '600ms',
      },
      backdropBlur: {
        'security': '4px',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}