import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from "fs";

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          ['babel-plugin-react-compiler', {
            // تنظیمات React Compiler
            runtimeModule: 'react-compiler-runtime'
          }]
        ]
      }
    })
  ],
  
  // تنظیمات بهینه‌سازی برای ویژوال ناول
  build: {
    // چانک‌های بزرگ‌تر برای asset های سنگین
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // جداسازی vendor libraries
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'game-engine': ['inkjs', 'howler', 'zustand'],
          'pixi': ['pixi.js', '@pixi/react']
        }
      }
    }
  },
  
  // برای دسترسی راحت‌تر به assets
  resolve: {
    alias: {
      '@': '/src',
      '@assets': '/public/assets',
      '@components': '/src/components',
      '@stores': '/src/stores',
      '@engine': '/src/engine',
      '@utils': '/src/utils',
      '@hooks': '/src/hooks'
    }
  },
  
  // تنظیمات dev server
  server: {
    host: "visualnovel.local",
    https: {
      key: fs.readFileSync("./visualnovel.local-key.pem"),
      cert: fs.readFileSync("./visualnovel.local.pem"),
    },
  }
})
