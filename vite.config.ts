import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig(({ command }) => ({
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      // Usa src/server.ts como entrada do servidor (wrapper de erros de SSR).
      server: { entry: "server" },
    }),
    viteReact(),
    tailwindcss(),
    // Nitro só entra no build; em produção na Vercel o preset é detectado automaticamente.
    ...(command === "build" ? [nitro()] : []),
  ],
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-start"],
  },
}));
