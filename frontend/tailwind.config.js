/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                peach: "#F6BFA6",
                nude: "#FCEFE6",
                orange: "#E68A5C",
                dark: "#9C4A2F",
                primary: '#F6BFA6', // Alias for peach
                secondary: '#E68A5C', // Alias for orange
            },
            fontFamily: {
                heading: ["Playfair Display", "serif"],
                body: ["Poppins", "sans-serif"],
                script: ["Allura", "cursive"],
            },
        },
    },
    plugins: [],
}
