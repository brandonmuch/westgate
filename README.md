# Westgate Mall

Westgate Mall is a Zimbabwe-focused digital shopping mall concept that brings independent and informal traders together in one place. Shoppers browse the mall, visit individual store pages, add products from different stores to one bag and prepare separate order messages for each trader.

Westgate Mall does not own products, collect customer payments or manage delivery. Orders, payment and fulfilment are handled directly between shoppers and individual stores.

## Demo experience

- Westgate Mall landing page with mall identity, editorial imagery and category discovery.
- Directory of ten fictional independent stores.
- Individual storefront for each store, with its own logo, cover image, description and product range.
- Thirty demo products, three per store.
- Category browsing, site search and product details.
- Shopping bag grouped by store, with a subtotal for each store.
- Guided checkout that collects the shopper's name and collection or delivery preference once.
- Separate order messages for each store. The current demo lets shoppers copy each message.

## Demo stores

| Store | Category | Products |
|---|---|---|
| Harare Wardrobe | Fashion and clothing | Everyday linen shirt, pleated wide-leg trousers, printed cotton day dress |
| Sole Culture | Shoes and footwear | Everyday low-top sneakers, lightweight running shoes, minimal leather-look slides |
| Nook Living | Home and living | Woven storage basket, ceramic serving bowl, textured cotton throw |
| Glow Market | Beauty and personal care | Daily gentle cleanser, hydrating daily moisturiser, whipped body butter |
| Pocket Tech | Electronics and tech accessories | Braided USB-C charging cable, compact wireless earbuds, clear protective phone case |
| Little Loop Kids | Children's clothing and accessories | Printed cotton T-shirt, two-piece toddler set, mini canvas backpack |
| Fresh Basket | Food and fresh produce | Seasonal fruit selection, fresh leafy greens bundle, everyday pantry hamper |
| Bead & Bloom | Handmade jewellery and gifts | Colourful beaded bracelet set, statement drop earrings, beaded phone charm |
| Carry House | Bags and everyday accessories | Structured everyday tote, everyday crossbody bag, mini evening bag |
| Green Corner | Plants and garden essentials | Potted snake plant, succulent trio, hand-finished terracotta planter |

All store names, product names, descriptions and prices are illustrative demo content, not confirmed trader listings or live prices.

## Image assets

The Stitch-generated image set is stored at:

\`public/images/stitch_task_action_tracker/stitch_task_action_tracker/\`

It includes the Westgate Mall mark, hero and supporting editorial images, six category photographs, ten store logo images, ten store covers and thirty product photographs.

The app references these uploaded images directly. Keep the existing folder and filenames unchanged unless the paths in \`src/catalog.ts\` are updated too.

## Project structure

- \`src/App.tsx\`: routes, page components, search, bag and guided checkout.
- \`src/catalog.ts\`: store, category, product and image data.
- \`src/styles.css\`: styling and responsive layouts.
- \`public/images/\`: uploaded Stitch-generated imagery.
- \`public/favicon.svg\`: Westgate Mall browser icon.

## Local development

\`\`\`bash
npm install
npm run dev
\`\`\`

## Build and deploy

\`\`\`bash
npm run build
npx wrangler deploy
\`\`\`

Wrangler uses single-page-application routing so direct navigation to React Router pages resolves to the app shell. Keep the Workers Builds dashboard Build command empty while the Wrangler custom build command is enabled, to avoid running the build twice.

## Demo limitations

### Store WhatsApp contacts

Verified WhatsApp numbers have not been supplied for the ten demo stores. Checkout therefore prepares a separate order message for each store and lets the shopper copy it. It does not open a pre-addressed WhatsApp chat or claim an order was sent.

Add a verified international-format WhatsApp number to the corresponding store object in \`src/catalog.ts\` before enabling click-to-chat. Do not add invented numbers.

### Payments and fulfilment

There is no payment gateway, payment collection, central stock management or delivery integration in this demo. Shoppers and stores arrange availability, payment, collection and delivery directly.

### Trader dashboard and administration

This is the public shopper-facing demo. Self-serve trader registration, store approval, product management, account security, subscription billing, sponsored-placement purchasing and a production dashboard are not implemented yet.

### Data and privacy

The shopping bag and checkout form run in the shopper's browser. No order is transmitted to Westgate Mall or stored in a backend. Before launch, implement appropriate data handling, security, store terms, a privacy notice and a process for reporting and removing listings.

### Before launch

Replace the fictional stores, demo products, contact details and illustrative prices with information confirmed by participating traders. Confirm business registration, applicable tax and data-protection requirements, store responsibilities and commercial terms with qualified local advisers.

## Brand and content principles

- Westgate Mall is the discovery destination. Each trader remains an independent store.
- Store names and product details are editable website content, not text baked into images.
- Sponsored placements must be labelled clearly in the website interface.
- Do not imply that Westgate Mall owns stock, receives payments or fulfils orders.
- Keep shopper browsing clear and mobile-first. Keep trader management simple when that part of the platform is built.
