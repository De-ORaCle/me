import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import fs from 'node:fs';
import path from 'node:path';

const BALLOT_IDS = ['electpoll', 'minion-ai', 'auraui', 'shreddr'];

function createDefaultTallies() {
  return {
    electpoll: 0,
    'minion-ai': 0,
    auraui: 0,
    shreddr: 0,
  };
}

/**
 * Lightweight dev-only persistence endpoint (/api/ballot) so cross-browser votes
 * persist locally during `astro dev` without requiring a server adapter for static builds.
 */
function localBallotDevPlugin() {
  const dataPath = path.resolve('.astro/ballot-votes.json');

  const readTallies = () => {
    try {
      if (fs.existsSync(dataPath)) {
        const parsed = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
        const base = createDefaultTallies();
        for (const id of BALLOT_IDS) {
          if (typeof parsed[id] === 'number' && parsed[id] >= 0) {
            base[id] = Math.floor(parsed[id]);
          }
        }
        return base;
      }
    } catch {
      // ignore corrupted file
    }
    return createDefaultTallies();
  };

  const writeTallies = (tallies) => {
    fs.mkdirSync(path.dirname(dataPath), { recursive: true });
    fs.writeFileSync(dataPath, JSON.stringify(tallies, null, 2), 'utf-8');
  };

  return {
    name: 'local-ballot-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/ballot', (req, res) => {
        res.setHeader('Content-Type', 'application/json');

        if (req.method === 'GET') {
          res.statusCode = 200;
          res.end(JSON.stringify({ tallies: readTallies(), source: 'local-server' }));
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk.toString();
          });
          req.on('end', () => {
            try {
              const payload = JSON.parse(body || '{}');
              const choice = payload.choice || null;
              const previous = payload.previous || null;
              const tallies = readTallies();

              if (previous && BALLOT_IDS.includes(previous) && tallies[previous] > 0) {
                tallies[previous] -= 1;
              }
              if (choice && BALLOT_IDS.includes(choice)) {
                tallies[choice] += 1;
              }

              writeTallies(tallies);
              res.statusCode = 200;
              res.end(JSON.stringify({ tallies, source: 'local-server' }));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Invalid ballot payload' }));
            }
          });
          return;
        }

        res.statusCode = 405;
        res.end(JSON.stringify({ error: 'Method not allowed' }));
      });
    },
  };
}

export default defineConfig({
  site: 'https://bukola.olapade.site',
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  vite: {
    plugins: [localBallotDevPlugin()],
  },
});
