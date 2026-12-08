
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({

    base: "/Will-Autos/",

    plugins: [
        react(),
        tailwindcss()
    ]

});
