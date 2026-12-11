# ankit.dev portfolio

A responsive full stack portfolio starter for Ankit Jadoun, built with React, Vite, Tailwind CSS, Framer Motion, Express, and MongoDB.

## Project structure

- client/ — React portfolio, responsive styling, theme switcher, and contact form
- server/ — Express API, MongoDB contact storage, and production frontend hosting

## Run locally in VS Code

### Requirements

- Node.js 20 or newer (includes npm)
- Visual Studio Code

### Setup

1. Extract the ZIP, then open the `ankit-dev-portfolio` folder in VS Code. Open the folder that contains the root `package.json`.
2. In VS Code, choose **Terminal → New Terminal**. The terminal should start in the project folder.
3. Install dependencies:

   ```powershell
   npm install
   npm --prefix client install
   npm --prefix server install
   ```

4. To run the portfolio UI only, start Vite:

   ```powershell
   npm run dev:client
   ```

5. Open **http://localhost:5173** in your browser. Stop the local server with **Ctrl+C** in the VS Code terminal.

### Contact form and API (optional)

The contact API needs a MongoDB connection. In the VS Code terminal, copy the example environment file, then open `server/.env` and set `MONGODB_URI` to your MongoDB connection string. Keep `CLIENT_ORIGIN=http://localhost:5173` for local development.

```powershell
Copy-Item server/.env.example server/.env
npm run dev
```

This starts the client on port 5173 and the Express API on port 5000. The client proxies `/api` requests to the API; its health endpoint is **http://localhost:5000/api/health**. Without a working MongoDB URI, the portfolio UI still runs, but contact form submissions cannot be saved.

Run the API checks with `npm --prefix server test`. They use Node's built-in test runner and a temporary in-memory model, so they do not require a database connection or production credentials.

## Personalize the content

Edit client/src/data/portfolio.js to update your profile, social links, skills, work history, education, certificates, and the three project cards. The supplied resume details, project destinations, and certificate links are included. The hero developer composition is built with lightweight HTML and CSS. Replace the contact form's starter deployment configuration before publishing.

The desktop layout uses a wide editorial grid, while phone screens use a centered profile layout, swipe friendly project cards, and a fixed quick navigation dock. Both layouts share the same content and animation system, with reduced motion preferences respected. Optimized WebP screenshots for the three projects live in client/public/images/projects/.

## Contact form and MongoDB storage

The existing `/api/contact` endpoint validates the name, email, and message, applies a per-IP rate limit, and stores each valid submission in MongoDB. On database success it returns a confirmation to the form. If MongoDB is unavailable or the save fails, the endpoint returns an error and the form retains the entered values. No SMTP service, email provider, or email credentials are used.

## Resume

The supplied DOCX resume is served from client/public/Ankit_Jadoun_Resume.docx. Update that asset when the resume changes.

## Deploy

### Frontend: Vercel or Netlify

- Set the project root to client.
- Build command: npm run build.
- Output folder: dist.
- Set `VITE_API_URL` to the deployed API origin, such as `https://api.example.com` (this is the public API URL, not a secret).
- Update the canonical URL, Open Graph URLs, sitemap, and robots file in client/index.html and client/public/ to your real domain.

### Backend: Render or Railway

- Set the service root to server.
- Install command: npm install.
- Start command: npm start.
- Add `MONGODB_URI` and `CLIENT_ORIGIN` (the exact frontend origin) in the backend host's environment settings. `PORT` is optional; most hosts assign it automatically.

### Single Node server

- Install packages with `npm --prefix client install` and `npm --prefix server install`.
- Build the frontend with `npm --prefix client run build`.
- Set `MONGODB_URI` and `CLIENT_ORIGIN` to your deployed site origin in the server environment. Set `PORT` only if your host does not provide it.
- Start with `npm start`; Express serves client/dist and the `/api` routes from one service.

### MongoDB Atlas

Create a cluster and database user, allow connections from your server host, and copy the Atlas connection string into MONGODB_URI. Keep .env private and use the hosting provider’s environment variable settings in production.

## SEO and accessibility

The site includes a descriptive title, meta description, social metadata, canonical URL placeholder, Person JSON-LD, favicon, robots.txt, and sitemap.xml. Project images include alt text, form controls have labels, keyboard focus is visible, and reduced motion is respected.

## Screenshots

Add deployment screenshots here after publishing.

## Responsive layout

The layout includes mobile-first breakpoints around 360px, 560px, 780px, and 1100px. Verify the site at 320px, 768px, 1024px, and 1440px in browser device emulation before launch.
