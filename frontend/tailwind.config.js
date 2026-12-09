// Palettes Tailwind par défaut redéfinies sur le carnet : les écrans de
// l'application (tableau de bord, pages légales) passent au même monde que
// l'accueil sans réécrire chaque classe. Voir DESIGN.md.
const ink = { 50: '#eef5f1', 100: '#dcece4', 200: '#b5cfc3', 300: '#9dbcae', 400: '#5b8577', 500: '#2f7a63', 600: '#16324f', 700: '#0f2440', 800: '#0f2440', 900: '#0a1a30', 950: '#07121f' }
const neutral = { 50: '#f4f8f6', 100: '#e8f0ec', 200: '#dbe9e2', 300: '#b5cfc3', 400: '#6b8494', 500: '#4a6577', 600: '#2a4763', 700: '#22405a', 800: '#1b3550', 900: '#16324f', 950: '#0f2440' }
const leaf = { 50: '#eef5f1', 100: '#dcece4', 200: '#a8d5c2', 300: '#7fbfa6', 400: '#4f9c82', 500: '#2f7a63', 600: '#2a6b57', 700: '#235a49', 800: '#1c493b', 900: '#15372d', 950: '#0e2520' }
const brick = { 50: '#fbefe9', 100: '#f6ddd2', 200: '#ecbca9', 300: '#df967b', 400: '#cc6a48', 500: '#b8461f', 600: '#a33d1b', 700: '#8a3317', 800: '#6f2913', 900: '#561f0f', 950: '#3d160b' }
const ochre = { 50: '#fdf6e3', 100: '#fbecc6', 200: '#f7dc9a', 300: '#f2c46d', 400: '#e8ad44', 500: '#d4952a', 600: '#a8731c', 700: '#7f5615', 800: '#5e4010', 900: '#45300c', 950: '#2e2008' }

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Alegreya Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                carnet: ['"Alegreya Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            colors: {
                primary: ink,
                emerald: ink, teal: ink, indigo: ink, blue: ink, sky: ink, cyan: ink, violet: ink, purple: ink,
                gray: neutral, slate: neutral, zinc: neutral,
                green: leaf, lime: leaf,
                red: brick, rose: brick, pink: brick, fuchsia: brick,
                amber: ochre, yellow: ochre, orange: ochre,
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
                finance: { navy: '#16324f', ink: '#16324f', emerald: '#16324f', teal: '#2f7a63', mint: '#eef5f1', gold: '#d4952a', 'gold-light': '#fbecc6', 'gold-muted': '#7f5615' }
            },
            fontSize: {
                // Alegreya Sans a un petit œil : les tailles d'interface montent d'un cran.
                xs: ['0.8125rem', { lineHeight: '1.15rem' }],
                sm: ['0.9375rem', { lineHeight: '1.35rem' }],
            },
            boxShadow: {
                // Règle du papier posé : pas d'ombre sur ce qui fait partie de la page.
                sm: '0 1px 0 #dbe9e2',
                DEFAULT: '0 1px 0 #b5cfc3',
                md: '0 1px 0 #b5cfc3',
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
