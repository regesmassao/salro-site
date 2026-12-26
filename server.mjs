import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const DIST_DIR = path.join(__dirname, 'dist');

app.disable('x-powered-by');

app.use(express.static(DIST_DIR, { dotfiles: 'ignore' }));

app.use((req, res) => {
  const indexHtml = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(indexHtml)) {
    return res.sendFile(indexHtml);
  }
  return res.status(404).type('text/plain').send('Build not found. Run npm run build first.');
});

app.listen(PORT, HOST, () => {
  process.stdout.write(`Salro production server listening on http://${HOST}:${PORT}\n`);
});
