import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Vercel's Supabase integration supplies unprefixed public values. Explicit
  // VITE_ settings win, and server-only keys must never be copied here.
  const env = loadEnv(mode, process.cwd(), "");
  if (!env.VITE_SUPABASE_URL && env.SUPABASE_URL) {
    process.env.VITE_SUPABASE_URL = env.SUPABASE_URL;
  }
  const publicKey = env.SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_ANON_KEY;
  if (!env.VITE_SUPABASE_PUBLISHABLE_KEY && publicKey) {
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY = publicKey;
  }

  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
