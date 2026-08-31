# RAQY Hoodies

A compact, deploy-ready React hoodie store inspired by the supplied e-commerce reference.

## Stack
- React + Vite
- Tailwind CSS
- React Router
- Context API + localStorage cart
- Lucide React icons

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

Upload the generated `dist` folder to Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any static host.

The project uses `HashRouter`, so direct-route refreshes work on static hosting without rewrite configuration.

## WhatsApp number
Open `src/App.jsx` and change:
```js
const WHATSAPP_NUMBER = '201000000000'
```
Use the international number without `+` or spaces.

## Main routes
- `#/` Home
- `#/shop` Shop / Category
- `#/product/:id` Product details
- `#/cart` Cart
