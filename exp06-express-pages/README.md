# Experiment 6: Express Server Serving Separate HTML Pages

- **Course Outcome:** CO3
- **Knowledge Level:** K3

## Aim

Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the Node.js `fs` module (`node:fs/promises`), and returns a `404` response for unknown routes.

## Files

- `server.js` – Express server with async `readFile()` helper
- `public/index.html` – Home page
- `public/about.html` – About page
- `public/contact.html` – Contact page
- `package.json` – Project metadata and `express` dependency (`"type": "module"`)

## Steps to Run

```bash
cd exp06-express-pages
npm install
node server.js
```

Open the routes in a browser or test with `curl`:

| Route | Expected File / Response | Status |
| :--- | :--- | :---: |
| `http://localhost:3002/` | `public/index.html` (Home Page) | `200 OK` |
| `http://localhost:3002/about` | `public/about.html` (About Page) | `200 OK` |
| `http://localhost:3002/contact` | `public/contact.html` (Contact Page) | `200 OK` |
| `http://localhost:3002/services` | `Page not found` | `404 Not Found` |

## Result

The Express.js server successfully reads and serves separate HTML files asynchronously for `/`, `/about`, and `/contact` using `readFile()`, and returns HTTP `404` (`Page not found`) for unrecognized routes.

Output screenshot: [`../output/exp06.png`](../output/exp06.png)
