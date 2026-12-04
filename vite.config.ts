import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Site de usuário (rpgouveia.github.io) é servido na raiz, então base = '/'.
// Se um dia o site for para um repositório de projeto, use base: '/<nome-do-repo>/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
