import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import {
  handleEvaluateOpportunity,
  handleSimulateScenario,
  handleProfitAutopsy,
  handleOcrInvoice,
  handleBenchmarkSupplier,
} from './src/server/apiHandler';

function apiPlugin(): Plugin {
  return {
    name: 'margin-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) {
          return next();
        }

        const url = req.url.split('?')[0];

        let body: any = {};
        if (req.method === 'POST' || req.method === 'PUT') {
          const buffers: Buffer[] = [];
          for await (const chunk of req) {
            buffers.push(chunk);
          }
          const raw = Buffer.concat(buffers).toString('utf-8');
          try {
            body = raw ? JSON.parse(raw) : {};
          } catch {
            body = {};
          }
        }

        try {
          if (url === '/api/evaluate-opportunity' && req.method === 'POST') {
            const result = await handleEvaluateOpportunity(body);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result));
            return;
          }

          if (url === '/api/simulate-scenario' && req.method === 'POST') {
            const result = await handleSimulateScenario(body);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result));
            return;
          }

          if (url === '/api/profit-autopsy' && req.method === 'POST') {
            const result = await handleProfitAutopsy(body);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result));
            return;
          }

          if (url === '/api/ocr-invoice' && req.method === 'POST') {
            const result = await handleOcrInvoice(body);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result));
            return;
          }

          if (url === '/api/benchmark-supplier' && req.method === 'POST') {
            const result = await handleBenchmarkSupplier(body);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result));
            return;
          }

          if (url === '/api/health') {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ status: 'ok', service: 'MARGIN Commercial Engine' }));
            return;
          }

          next();
        } catch (err: any) {
          console.error('API Middleware Error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message || 'Internal Server Error' }));
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
