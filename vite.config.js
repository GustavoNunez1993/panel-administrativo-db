import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// produccion build
/*export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    host: true, // accesible desde la red
    proxy: {
      '/api/v1': {
        target: 'http://192.168.205.139:8082',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});*/


 //desarrollo build
 export default defineConfig({
   plugins: [react()],
   server: {
     port: 5174,
     host: true, // accesible desde la red
     proxy: {
       '/api/v1': {
         target: 'http://localhost:8082',
         changeOrigin: true,
         secure: false,
       },
     },
   },
});