/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Scout official identity colors
                scout: {
                    purple: '#612d87',
                    yellow: '#ffcc00',
                    dark: '#4a2166',
                    light: '#f4f4f4',
                },
                // Mapping old names to new scout colors to prevent layout breaks
                navy: {
                    DEFAULT: '#612d87',
                    deep: '#4a2166',
                    mid: '#7b3fb3',
                    light: '#f4f4f4',
                },
                gold: {
                    DEFAULT: '#ffcc00',
                    light: '#ffd633',
                    dim: '#e6b800',
                    pale: '#fff5cc',
                },
            },
            fontFamily: {
                // Safe standard fonts to avoid loading issues
                display: ['system-ui', 'Georgia', 'serif'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            transitionTimingFunction: {
                'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
            },
        },
    },
    plugins: [],
};