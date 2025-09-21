import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss({
      config: {
        theme: {
          extend: {
            fontFamily: {
              inter: ['Inter', 'sans-serif'],
              playfair: ['Playfair Display', 'serif'],
            },
          },
        },
      },
    }),
  ],
})
