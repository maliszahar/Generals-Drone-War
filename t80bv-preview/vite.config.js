import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({server:{host:'0.0.0.0',allowedHosts:true},build:{rollupOptions:{input:{main:resolve(import.meta.dirname,'index.html'),barracks:resolve(import.meta.dirname,'barracks.html'),factory:resolve(import.meta.dirname,'factory.html'),bank:resolve(import.meta.dirname,'bank.html'),map:resolve(import.meta.dirname,'map.html')}}}});
