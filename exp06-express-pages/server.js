import express from 'express';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function servePage(file, res) {
  try {
    const html = await readFile(
      path.join(__dirname, 'public', file), 'utf8'
    );
    res.type('html').send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
}

app.get('/', (req, res) => servePage('index.html', res));
app.get('/about', (req, res) => servePage('about.html', res));
app.get('/contact', (req, res) => servePage('contact.html', res));

app.use((req, res) => res.status(404).send('Page not found'));

app.listen(3002, () => console.log('Open http://localhost:3002'));
