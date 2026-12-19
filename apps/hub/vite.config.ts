import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" zodat de build ook vanuit een submap of als los bestand werkt.
export default defineConfig({ plugins: [react()], base: "./" });
