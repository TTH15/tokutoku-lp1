/** @type {import('tailwindcss').Config} */
const config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                main: '#EDEAE6',
                accent: {
                    DEFAULT: '#A2E1C3',
                    dark: '#8DD1AD',
                },
                secondary: {
                    DEFAULT: '#FFE4D6',
                    dark: '#FFD4B8',
                },
                text: {
                    DEFAULT: '#333333',
                    light: '#666666',
                    lighter: '#999999',
                },
            },
            animation: {
                'pulse': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
        },
    },
    plugins: [],
}

export default config