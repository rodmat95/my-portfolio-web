import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// * Configuración de Vite con base condicional para GitHub Pages y dominio local en desarrollo
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === "build" ? "/my-portfolio-web/" : "/",
  server: {
    host: "rodmat95.test",
    port: 3000,
  },
}));
