# Designer Clothing Outlet

A multi-page fashion storefront concept for Designer Clothing Outlet at Sam Levy's Village, Borrowdale.

## Pages
- Home
- Shop all, Women, Men, Accessories and New arrivals
- Individual product pages
- Shopping bag
- Checkout preview
- About
- Contact

The catalogue, product names, sizes and prices are demonstration content. The bag is a local browser demo only. Payment, stock, customer account, delivery, contact form and order fulfilment integrations must be confirmed with the store before launch.

## Local development
```bash
npm install
npm run dev
```

## Cloudflare Workers Builds

The Wrangler configuration runs `bun run build` as a custom build step before `wrangler deploy`. Keep the Workers Builds dashboard **Build command** empty while this hook is enabled; setting both would run the build twice. Keep the deploy command as `npx wrangler deploy`.

## Build and deploy to Cloudflare Workers Static Assets
```bash
npm run build
npx wrangler deploy
```

The Wrangler configuration uses single-page-application routing so direct navigation to React Router pages resolves to the app shell.
