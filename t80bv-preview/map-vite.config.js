import { defineConfig } from 'vite';
export default defineConfig({
  server: { host: '0.0.0.0', allowedHosts: true },
  plugins: [{ name: 'map-preview-home', configureServer(server) {
    server.middlewares.use((req,res,next) => {
      if (req.url === '/') { res.writeHead(302, { Location: '/map.html' }); res.end(); }
      else next();
    });
  }}]
});
