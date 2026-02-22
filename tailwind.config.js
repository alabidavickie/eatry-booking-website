/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'bg-color': '#FAFAFA',
                'bg-card': '#FFFFFF',
                'text-dark': '#0A0A0A',
                'text-light': '#737373',
                'accent-gold': '#D4AF37',
                'accent-gold-hover': '#AA8B2B',
                'border-light': '#E5E5E5',
            },
            fontFamily: {
                heading: ['"Cormorant Garamond"', 'serif'],
                body: ['Manrope', 'sans-serif'],
            },
            boxShadow: {
                soft: '0 10px 40px -10px rgba(0, 0, 0, 0.08)',
                float: '0 20px 40px -10px rgba(0, 0, 0, 0.15)',
            },
            borderRadius: {
                xl: '12px',
            }
        },
    },
    plugins: [],
}
