//tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,tsx,jsx,mdx}',
        './src/components/**/*.{js,ts,tsx,jsx,mdx}',
        './src/app/**/*.{js.ts.jsx,tsx,mdx}',
    ],
    theme: {
        extend:{
            colors: {
                primary: '#002266',
                'accent-red': '#D42026',
                'background-light': '#f5f6f8',
                'background-dark': '#0f1623',
            },
            fontFamily: {
            // Configuramos 'sans' para que use la variable de Inter
            inter: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
            // Configuramos 'oswald' para que use la variable de Oswald
            oswald: ["var(--font-oswald)", "ui-sans-serif", "system-ui"],
            },
        },
    },
    plugins:[],
};
export default config;