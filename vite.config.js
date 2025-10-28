import { defineConfig } from "vite";

export default defineConfig({
  base: "/multi-page-app/",
  build: {
    rollupOptions: {
      input: {
        main: "./index.html",
        crypto: "./pages/crypto.html", // заменили weather на crypto
        books: "./pages/books.html",
        currency: "./pages/currency.html",
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
