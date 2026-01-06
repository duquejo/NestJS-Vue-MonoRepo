import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      }
    }
  }
})


// curl --request POST \
//     --header 'content-type: application/json' \
//     --url http://localhost:3000/graphql \
//     --data '{"query":"{\r\n  todos {\r\n    id\r\n    description\r\n    done\r\n  }\r\n}"}'