export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [require("daisyui")], // daisyui зазвичай працює через require навіть в ESM, або import
    daisyui: {
        themes: ["light", "dark", "cupcake", "dracula", "cyberpunk"],
    },
}