/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
                carnet: ['"Alegreya Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            colors: {
                primary: {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    200: '#a7f3d0',
                    300: '#6ee7b7',
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                    700: '#047857',
                    800: '#065f46',
                    900: '#064e3b',
                },
                // Monde visuel « carnet de suivi » (pages publiques)
                carnet: {
                    cover: '#cfe3da',
                    'cover-line': '#b5cfc3',
                    deep: '#2f5d50',
                    page: '#f4f8f6',
                    ink: '#16324f',
                    'ink-soft': '#2a4763',
                    band: '#a8d5c2',
                    'band-soft': '#dcece4',
                    grid: '#dbe9e2',
                    rule: '#9dbcae',
                    leaf: '#2f7a63',
                    tab: '#f2c46d',
                    'tab-soft': '#fbecc6',
                    stamp: '#b8461f',
                },
                finance: {
                    navy: '#0f172a',
                    ink: '#111827',
                    emerald: '#047857',
                    teal: '#0f766e',
                    mint: '#ecfdf5',
                    gold: '#b8962e',
                    'gold-light': '#fdf6dc',
                    'gold-muted': '#92740f',
                }
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in',
                'slide-up': 'slideUp 0.5s ease-out',
                'float-soft': 'floatSoft 4s ease-in-out infinite',
                'sheen': 'sheen 2.4s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                floatSoft: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-6px)' },
                },
                sheen: {
                    '0%, 100%': { filter: 'brightness(1)' },
                    '50%': { filter: 'brightness(1.08)' },
                }
            },
        },
    },
    plugins: [],
}
