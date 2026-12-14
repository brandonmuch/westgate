import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { categories, getProduct, getStore, getStoreProducts, mallAssets, products, stores } from "./catalog";
import type { Product, Store } from "./catalog";

type BagLine = { productSlug: string; quantity: number };
type BagContextValue = {
  items: BagLine[];
  add: (slug: string) => void;
  change: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};
const BagContext = createContext<BagContextValue | null>(null);

function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagLine[]>(() => {
    try {
      const parsed: unknown = JSON.parse(window.localStorage.getItem("westgate-demo-bag") || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item): item is BagLine => item && typeof item.productSlug === "string" && Number.isInteger(item.quantity) && item.quantity > 0 && Boolean(getProduct(item.productSlug)));
    } catch { return []; }
  });
  useEffect(() => {
    try { window.localStorage.setItem("westgate-demo-bag", JSON.stringify(items)); } catch { /* Browser storage may be unavailable. */ }
  }, [items]);
  const add = (slug: string) => setItems((current) => {
    const found = current.find((item) => item.productSlug === slug);
    return found ? current.map((item) => item.productSlug === slug ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { productSlug: slug, quantity: 1 }];
  });
  const change = (slug: string, quantity: number) => setItems((current) => quantity < 1 ? current.filter((item) => item.productSlug !== slug) : current.map((item) => item.productSlug === slug ? { ...item, quantity } : item));
  const remove = (slug: string) => setItems((current) => current.filter((item) => item.productSlug !== slug));
  return <BagContext.Provider value={{ items, add, change, remove, clear: () => setItems([]) }}>{children}</BagContext.Provider>;
}
function useBag() {
  const value = useContext(BagContext);
  if (!value) throw new Error("useBag must be used inside BagProvider");
  return value;
}
const money = (value: number) => "US$" + value.toFixed(2);
const countItems = (items: BagLine[]) => items.reduce((sum, item) => sum + item.quantity, 0);

function Icon({ name }: { name: "search" | "bag" | "menu" | "close" | "arrow" | "plus" }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "search") return <svg {...common}><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 4.2 4.2" /></svg>;
  if (name === "bag") return <svg {...common}><path d="M5 8.5h14l1 12H4l1-12Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>;
  if (name === "menu") return <svg {...common}><path d="M3 7h18M3 12h18M3 17h18" /></svg>;
  if (name === "close") return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  if (name === "plus") return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
  return <svg {...common}><path d="M4 12h15M13 5l7 7-7 7" /></svg>;
}
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

function Header() {
  const { items } = useBag();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const location = useLocation();
  const matchingProducts = useMemo(() => products.filter((p) => (p.name + " " + p.category).toLowerCase().includes(search.toLowerCase())).slice(0, 5), [search]);
  const matchingStores = useMemo(() => stores.filter((s) => (s.name + " " + s.category).toLowerCase().includes(search.toLowerCase())).slice(0, 4), [search]);
  useEffect(() => { setMenuOpen(false); setSearchOpen(false); setSearch(""); }, [location.pathname]);
  return <>
    <div className="announcement"><span>Discover independent shops across one digital mall.</span><span>Ten demo stores. Thirty products. One place to explore.</span></div>
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Westgate Mall home"><img src={mallAssets.mark} alt="" /><span><strong>WESTGATE</strong><small>MALL</small></span></Link>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        <NavLink to="/stores">Stores</NavLink><NavLink to="/how-it-works">How it works</NavLink><a href="/#categories">Categories</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button" type="button" aria-label="Search stores and products" onClick={() => setSearchOpen(true)}><Icon name="search" /></button>
        <Link className="bag-link" to="/bag" aria-label={"Shopping bag, " + countItems(items) + " items"}><Icon name="bag" /><span>{countItems(items)}</span></Link>
        <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
      </div>
    </header>
    <AnimatePresence>
      {searchOpen && <motion.div className="search-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
        <motion.section className="search-panel" initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} role="dialog" aria-modal="true" aria-label="Search stores and products">
          <div className="search-heading"><span>Search Westgate Mall</span><button className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><Icon name="close" /></button></div>
          <input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search stores, products or categories" />
          {search.trim() ? <div className="search-results">
            {matchingStores.map((store) => <Link key={store.id} to={"/stores/" + store.id}><span>Store · {store.name}</span><span>{store.category}</span></Link>)}
            {matchingProducts.map((product) => <Link key={product.slug} to={"/product/" + product.slug}><span>{product.name}</span><span>{money(product.price)}</span></Link>)}
            {matchingStores.length === 0 && matchingProducts.length === 0 && <p>No matches yet. Try another search.</p>}
          </div> : <p className="search-hint">Try fashion, homeware, skincare or fresh produce.</p>}
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  </>;
}

function SectionHeading({ title, description, link, linkText }: { title: string; description: string; link?: string; linkText?: string }) {
  return <div className="section-heading"><div><h2>{title}</h2><p>{description}</p></div>{link && <Link to={link} className="text-link">{linkText || "Explore all"} <Icon name="arrow" /></Link>}</div>;
}
function StoreCard({ store, sponsored = false }: { store: Store; sponsored?: boolean }) {
  return <article className="store-card">
    <Link to={"/stores/" + store.id} className="store-card-cover"><img src={store.cover} alt={store.name + " shop display"} loading="lazy" />{sponsored && <span className="sponsored-label">Sponsored</span>}</Link>
    <div className="store-card-body"><Link to={"/stores/" + store.id} className="store-logo"><img src={store.logo} alt="" loading="lazy" /></Link>
      <div className="store-card-copy"><p className="eyebrow">{store.category}</p><h3><Link to={"/stores/" + store.id}>{store.name}</Link></h3><p>{store.description}</p><Link className="text-link" to={"/stores/" + store.id}>Visit store <Icon name="arrow" /></Link></div>
    </div>
  </article>;
}
function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const store = getStore(product.storeId);
  return <motion.article className="product-card" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: .42, delay: Math.min(index % 4, 3) * .04 }}>
    <Link className="product-image" to={"/product/" + product.slug}><img src={product.image} alt={product.name} loading={index < 4 ? "eager" : "lazy"} decoding="async" />{product.isNew && <span className="product-tag">New arrival</span>}</Link>
    <div className="product-info"><div><p className="product-category">{store?.name} · {product.category}</p><h3><Link to={"/product/" + product.slug}>{product.name}</Link></h3></div><span className="product-price">{money(product.price)}</span></div>
    <Link className="product-add-link" to={"/product/" + product.slug}>View product <Icon name="arrow" /></Link>
  </motion.article>;
}

function HomePage() {
  const featured = stores.filter((store) => store.featured);
  const highlights = products.filter((product) => product.isNew).slice(0, 6);
  return <main id="main-content">
    <section className="mall-hero" style={{ backgroundImage: "linear-gradient(90deg, rgba(9,18,15,.82) 0%, rgba(9,18,15,.45) 52%, rgba(9,18,15,.08) 100%), url(" + mallAssets.hero + ")" }}>
      <div className="mall-hero-copy"><p className="eyebrow light">A better way to discover local shops</p><h1>One mall.<br />Many local finds.</h1><p className="hero-description">Explore independent stores across fashion, home, beauty, food and more. Find what you need, then order directly from the shop.</p><div className="hero-actions"><Link className="button button-light" to="/stores">Explore the stores <Icon name="arrow" /></Link><Link className="hero-text-link" to="/how-it-works">How it works</Link></div></div>
      <div className="hero-footnote"><span>Independent shops</span><span>One place to explore</span></div>
    </section>
    <section className="intro-band"><p>Westgate Mall brings independent Zimbabwean traders together in one easy-to-browse place. Every shop keeps its own products, prices and customer conversations.</p><div className="intro-stat"><strong>10</strong><span>demo stores</span></div><div className="intro-stat"><strong>30</strong><span>products to explore</span></div></section>
    <section id="categories" className="content-section"><SectionHeading title="Find your kind of shop" description="Start with a category, then explore the independent stores inside it." link="/stores" linkText="Browse all stores" /><div className="category-grid">{categories.slice(0, 6).map((category) => <Link key={category.id} to={"/category/" + category.id} className="category-card"><img src={category.image} alt="" loading="lazy" /><span className="category-overlay" /><span className="category-card-title">{category.name}<Icon name="arrow" /></span></Link>)}</div></section>
    <section className="content-section sponsored-section"><SectionHeading title="Featured in the mall" description="Sponsored demo placements, clearly marked for shoppers." link="/stores" linkText="See every store" /><div className="store-grid featured-stores">{featured.map((store) => <StoreCard key={store.id} store={store} sponsored />)}</div></section>
    <section className="content-section store-directory-section"><SectionHeading title="Explore the stores" description="Ten independent shops, each with its own products and point of view." link="/stores" linkText="Browse the directory" /><div className="store-grid">{stores.map((store) => <StoreCard key={store.id} store={store} />)}</div></section>
    <section className="content-section new-in-section"><SectionHeading title="A few things to discover" description="A cross-section of products available across the mall." /><div className="product-grid">{highlights.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div></section>
    <section className="mall-editorial"><div className="mall-editorial-image"><img src={mallAssets.community} alt="Independent shop owners together in a retail setting" loading="lazy" /></div><div className="mall-editorial-copy"><p className="eyebrow">Made up of independent shops</p><h2>Different stores.<br />One place to find them.</h2><p>Westgate Mall helps shoppers discover local businesses without changing how those businesses operate. You browse here and speak to each store directly when you are ready to order.</p><Link to="/how-it-works" className="text-link">See how the mall works <Icon name="arrow" /></Link></div></section>
  </main>;
}

function StoreDirectoryPage() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? stores : stores.filter((store) => store.categorySlug === filter);
  return <main id="main-content" className="page-wrap"><div className="page-intro"><div><p className="eyebrow">The Westgate directory</p><h1>Find your next<br />favourite shop.</h1><p>Browse independent stores and discover a different range of products in every shop.</p></div><span className="result-count">{filtered.length} stores</span></div>
    <div className="filter-row"><button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All stores</button>{categories.map((category) => <button key={category.id} className={filter === category.id ? "active" : ""} onClick={() => setFilter(category.id)}>{category.name}</button>)}</div>
    <div className="store-grid directory-grid">{filtered.map((store) => <StoreCard key={store.id} store={store} sponsored={Boolean(store.featured)} />)}</div>
  </main>;
}

function StorePage() {
  const { storeSlug = "" } = useParams();
  const store = getStore(storeSlug);
  const items = getStoreProducts(storeSlug);
  if (!store) return <NotFoundPage />;
  return <main id="main-content"><div className="store-hero" style={{ backgroundImage: "linear-gradient(90deg, rgba(8,14,12,.76), rgba(8,14,12,.1)), url(" + store.cover + ")" }}><div className="store-hero-copy"><p className="eyebrow light">{store.category}</p><h1>{store.name}</h1><p>{store.description}</p><span className="store-hero-note">An independent shop at Westgate Mall</span></div></div>
    <section className="store-catalogue"><div className="store-profile"><div className="store-profile-logo"><img src={store.logo} alt={store.name + " logo"} /></div><div><p className="eyebrow">{store.category}</p><h2>{store.name}</h2><p>{store.description}</p></div><span className="store-product-count">{items.length} products</span></div>
      <div className="catalogue-heading"><div><h2>Shop this store</h2><p>Orders and arrangements are confirmed directly with this store.</p></div></div>
      <div className="product-grid">{items.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div>
      <p className="demo-disclaimer">Demo products, descriptions and prices are illustrative and should be confirmed by the trader before launch.</p>
    </section>
  </main>;
}

function CategoryPage() {
  const { categorySlug = "" } = useParams();
  const category = categories.find((item) => item.id === categorySlug);
  const categoryStores = stores.filter((store) => store.categorySlug === categorySlug);
  const categoryProducts = products.filter((product) => categoryStores.some((store) => store.id === product.storeId));
  if (!category) return <NotFoundPage />;
  return <main id="main-content" className="page-wrap"><div className="category-page-hero"><img src={category.image} alt="" /><div><p className="eyebrow light">Explore a category</p><h1>{category.name}</h1><p>{category.description}</p></div></div>
    <SectionHeading title="Stores in this category" description="Every store manages its own range." /><div className="store-grid">{categoryStores.map((store) => <StoreCard key={store.id} store={store} />)}</div>
    <SectionHeading title="Products to browse" description="A first look at what's available." /><div className="product-grid">{categoryProducts.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div>
  </main>;
}

function ProductPage() {
  const { slug = "" } = useParams();
  const product = getProduct(slug);
  const store = product ? getStore(product.storeId) : undefined;
  const { add } = useBag();
  const [added, setAdded] = useState(false);
  if (!product || !store) return <NotFoundPage />;
  const related = getStoreProducts(store.id).filter((item) => item.slug !== product.slug);
  return <main id="main-content" className="page-wrap product-page"><div className="breadcrumb"><Link to="/">Westgate Mall</Link><span>/</span><Link to={"/stores/" + store.id}>{store.name}</Link><span>/</span><span>{product.name}</span></div>
    <div className="product-detail"><div className="product-detail-image"><img src={product.image} alt={product.name} /></div><div className="product-detail-copy">
      <Link to={"/stores/" + store.id} className="product-store-link"><img src={store.logo} alt="" /><span>{store.name}</span></Link>
      <p className="eyebrow">{store.category} / {product.category}</p><h1>{product.name}</h1><p className="detail-price">{money(product.price)}</p><p className="detail-description">{product.description}</p>
      <p className="detail-information">This product is listed by {store.name}. Availability and final details are confirmed directly with the store.</p>
      <button className="button button-green add-to-bag" type="button" onClick={() => { add(product.slug); setAdded(true); }}>{added ? "Added to your bag" : "Add to bag"} <Icon name="arrow" /></button>
      {added && <p className="success-message" role="status">Added to your bag. <Link to="/bag">View bag</Link></p>}
    </div></div>
    <div className="related-products"><SectionHeading title="More from this store" description={"Explore more products from " + store.name + "."} link={"/stores/" + store.id} linkText="Visit store" /><div className="product-grid">{related.map((item, index) => <ProductCard key={item.slug} product={item} index={index} />)}</div></div>
  </main>;
}

function BagPage() {
  const { items, change, remove } = useBag();
  const lines = items.map((item) => ({ ...item, product: getProduct(item.productSlug) })).filter((item): item is BagLine & { product: Product } => Boolean(item.product));
  const grouped = stores.map((store) => ({ store, items: lines.filter((line) => line.product.storeId === store.id) })).filter((group) => group.items.length > 0);
  const subtotal = lines.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  return <main id="main-content" className="page-wrap bag-page"><div className="page-intro compact"><div><p className="eyebrow">Your selection</p><h1>Your shopping<br />bag.</h1><p>Products are grouped by the store selling them. Each store receives its own order.</p></div><span className="result-count">{countItems(items)} items</span></div>
    {lines.length === 0 ? <div className="empty-bag"><h2>Your bag is ready for a few finds.</h2><p>Explore the mall and add products from different stores.</p><Link className="button button-dark" to="/stores">Explore the stores <Icon name="arrow" /></Link></div> : <div className="bag-layout"><div className="bag-groups">{grouped.map(({ store, items: storeItems }) => {
      const storeSubtotal = storeItems.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
      return <section className="bag-store-group" key={store.id}><div className="bag-store-heading"><img src={store.logo} alt="" /><div><p className="eyebrow">{store.category}</p><h2>{store.name}</h2></div><span>{storeItems.length} products</span></div>
        {storeItems.map((item) => <article className="bag-line" key={item.product.slug}><Link to={"/product/" + item.product.slug} className="bag-line-image"><img src={item.product.image} alt={item.product.name} /></Link><div className="bag-line-copy"><h3><Link to={"/product/" + item.product.slug}>{item.product.name}</Link></h3><p>{money(item.product.price)} each</p><button className="remove-line" onClick={() => remove(item.product.slug)}>Remove</button></div><div className="quantity-control"><button onClick={() => change(item.product.slug, item.quantity - 1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => change(item.product.slug, item.quantity + 1)} aria-label="Increase quantity">+</button></div></article>)}
        <div className="store-subtotal"><span>{store.name} subtotal</span><strong>{money(storeSubtotal)}</strong></div></section>;
    })}</div><aside className="bag-summary"><p className="eyebrow">Order overview</p><h2>Across {grouped.length} {grouped.length === 1 ? "store" : "stores"}</h2><div><span>Items</span><strong>{countItems(items)}</strong></div><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>There is no payment on Westgate Mall. Delivery, collection and payment are arranged with each store.</p><Link className="button button-green" to="/checkout">Continue to checkout <Icon name="arrow" /></Link><Link className="continue-link" to="/stores">Continue exploring</Link></aside></div>}
    <p className="demo-disclaimer">Demo catalogue. Product names, images and prices are illustrative. No payment is collected on this website.</p>
  </main>;
}

function CheckoutPage() {
  const { items, clear } = useBag();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [fulfilment, setFulfilment] = useState("collection");
  const [address, setAddress] = useState("");
  const [copied, setCopied] = useState("");
  const lines = items.map((item) => ({ ...item, product: getProduct(item.productSlug) })).filter((item): item is BagLine & { product: Product } => Boolean(item.product));
  const grouped = stores.map((store) => ({ store, items: lines.filter((line) => line.product.storeId === store.id) })).filter((group) => group.items.length > 0);
  const valid = name.trim().length > 1 && (fulfilment === "collection" || address.trim().length > 4);
  if (!lines.length) return <main className="page-wrap"><div className="empty-bag"><h1>Your bag is empty.</h1><Link className="button button-dark" to="/stores">Browse stores</Link></div></main>;
  const messageFor = (store: Store, storeLines: Array<BagLine & { product: Product }>) => {
    const subtotal = storeLines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
    const productLines = storeLines.map((line) => line.quantity + " x " + line.product.name + " (" + money(line.product.price * line.quantity) + ")").join("\n");
    return ["Westgate Mall order enquiry", "Store: " + store.name, "Customer: " + name, "Fulfilment: " + (fulfilment === "delivery" ? "Delivery" : "Collection"), fulfilment === "delivery" ? "Address: " + address : "", "", productLines, "", "Store subtotal: " + money(subtotal), "Please confirm availability, payment and fulfilment arrangements."].filter(Boolean).join("\n");
  };
  async function copyOrder(store: Store, storeLines: Array<BagLine & { product: Product }>) {
    try { await navigator.clipboard.writeText(messageFor(store, storeLines)); setCopied(store.id); }
    catch { setCopied("failed"); }
  }
  return <main id="main-content" className="page-wrap checkout-page"><div className="page-intro compact"><div><p className="eyebrow">A few details before you order</p><h1>Order with<br />each store.</h1><p>Your details are collected once, then used in each store's separate order message.</p></div><span className="result-count">Step {Math.min(step + 1, 3)} of 3</span></div>
    <div className="checkout-progress"><span style={{ width: (Math.min(step + 1, 3) / 3 * 100) + "%" }} /></div>
    {step === 0 && <section className="checkout-question"><p className="eyebrow">01 · Your details</p><h2>What name should stores use?</h2><label className="field-label" htmlFor="shopper-name">Your name</label><input id="shopper-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your name" autoComplete="name" /><div className="checkout-actions"><Link to="/bag" className="text-link">Back to bag</Link><button className="button button-green" disabled={name.trim().length < 2} onClick={() => setStep(1)}>Continue <Icon name="arrow" /></button></div></section>}
    {step === 1 && <section className="checkout-question"><p className="eyebrow">02 · Collection or delivery</p><h2>How would you like to receive your order?</h2><div className="choice-list"><label className={fulfilment === "collection" ? "choice selected" : "choice"}><input type="radio" name="fulfilment" checked={fulfilment === "collection"} onChange={() => setFulfilment("collection")} /><span><strong>I'll collect</strong><small>Arrange collection directly with each store.</small></span></label><label className={fulfilment === "delivery" ? "choice selected" : "choice"}><input type="radio" name="fulfilment" checked={fulfilment === "delivery"} onChange={() => setFulfilment("delivery")} /><span><strong>I'd like delivery</strong><small>Each store will confirm delivery availability and fees.</small></span></label></div><div className="checkout-actions"><button className="button-plain text-link" onClick={() => setStep(0)}>Back</button><button className="button button-green" onClick={() => setStep(2)}>Continue <Icon name="arrow" /></button></div></section>}
    {step === 2 && <section className="checkout-question"><p className="eyebrow">03 · Delivery details</p><h2>{fulfilment === "delivery" ? "Where should stores deliver?" : "Review your order details."}</h2>{fulfilment === "delivery" ? <><label className="field-label" htmlFor="delivery-address">Delivery address</label><textarea id="delivery-address" rows={3} value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Enter your address and any useful directions" /></> : <p className="checkout-explainer">You selected collection. Each store will confirm its collection arrangements directly with you.</p>}<div className="checkout-actions"><button className="button-plain text-link" onClick={() => setStep(1)}>Back</button><button className="button button-green" disabled={!valid} onClick={() => setStep(3)}>Prepare store orders <Icon name="arrow" /></button></div></section>}
    {step === 3 && <section className="checkout-orders"><p className="eyebrow">Your order messages</p><h2>One message for each store.</h2><p className="checkout-explainer">Your details are ready. Copy each store's order message and send it to that store on WhatsApp. The demo stores do not yet have verified WhatsApp contacts, so no pre-addressed chat is opened.</p>
      {grouped.map(({ store, items: storeItems }) => <article className="checkout-store-order" key={store.id}><div className="checkout-store-title"><img src={store.logo} alt="" /><div><h3>{store.name}</h3><p>{storeItems.length} selected {storeItems.length === 1 ? "item" : "items"} · {money(storeItems.reduce((sum, line) => sum + line.product.price * line.quantity, 0))}</p></div></div><pre>{messageFor(store, storeItems)}</pre><div className="checkout-order-actions"><button className="button button-green" onClick={() => copyOrder(store, storeItems)}>{copied === store.id ? "Copied order message" : "Copy order message"}</button><span>{copied === "failed" ? "Clipboard access was unavailable. Select and copy the message above." : "WhatsApp number to be confirmed"}</span></div></article>)}
      <div className="checkout-final-note">Payment and delivery are arranged directly between you and each store. Westgate Mall does not collect payment.</div><button className="button button-dark" onClick={clear}>Clear demo bag</button>
    </section>}
  </main>;
}

function HowItWorksPage() {
  return <main id="main-content" className="page-wrap how-page"><div className="page-intro"><div><p className="eyebrow">A simpler way to shop local</p><h1>Browse here.<br />Order directly.</h1><p>Westgate Mall brings independent stores into one easy-to-browse destination. Every store manages its own products and speaks to its customers directly.</p></div><span className="result-count">How it works</span></div>
    <div className="steps-grid"><article><span>01</span><h2>Discover stores</h2><p>Browse categories and explore independent shops from one place.</p></article><article><span>02</span><h2>Build your bag</h2><p>Add products from different stores. Your bag keeps each store's items together.</p></article><article><span>03</span><h2>Send each order</h2><p>Share a separate order message with each store. The store confirms availability, payment and delivery or collection.</p></article></div>
    <section className="how-editorial"><img src={mallAssets.shopper} alt="A shopper browsing independent stores on a phone" /><div><p className="eyebrow">The mall is the meeting place</p><h2>One place to browse.<br />Direct conversations with shops.</h2><p>Westgate Mall helps shoppers find local stores. Products, payments, fulfilment and customer service remain with each independent trader.</p></div></section>
    <section className="trader-invite"><img src={mallAssets.trader} alt="An independent trader preparing products for their shop" /><div><p className="eyebrow light">For independent traders</p><h2>Your shop deserves<br />to be discovered.</h2><p>Westgate gives independent sellers a simple digital shopfront inside a mall shoppers can browse. Trader applications and store onboarding will be added after the process is confirmed.</p></div></section>
  </main>;
}
function NotFoundPage() {
  return <main className="page-wrap not-found"><p className="eyebrow">Page not found</p><h1>That shop<br />isn't here.</h1><p>Try browsing the Westgate store directory instead.</p><Link className="button button-dark" to="/stores">Explore stores <Icon name="arrow" /></Link></main>;
}
function Footer() {
  return <footer className="site-footer"><div className="footer-main">
    <div className="footer-brand"><Link to="/" className="footer-logo"><img src={mallAssets.mark} alt="" /><span><strong>WESTGATE</strong><small>MALL</small></span></Link><p>A digital home for independent shops and local finds.</p></div>
    <div className="footer-links"><p>Explore</p><Link to="/stores">All stores</Link><Link to="/#categories">Categories</Link><Link to="/how-it-works">How it works</Link></div>
    <div className="footer-links"><p>For traders</p><span>Trader onboarding coming soon</span><span>Independent stores welcome</span></div>
    <div className="footer-visit"><h2>Many local shops.<br /><em>One place to start.</em></h2><Link to="/stores" className="text-link">Explore Westgate <Icon name="arrow" /></Link></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Westgate Mall. Demo concept.</span><span>Independent stores. Direct orders.</span></div></footer>;
}
function AppRoutes() {
  const location = useLocation();
  return <><ScrollToTop /><Header /><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} transition={{ duration:.16 }}>
    <Routes><Route path="/" element={<HomePage />} /><Route path="/stores" element={<StoreDirectoryPage />} /><Route path="/stores/:storeSlug" element={<StorePage />} /><Route path="/category/:categorySlug" element={<CategoryPage />} /><Route path="/product/:slug" element={<ProductPage />} /><Route path="/bag" element={<BagPage />} /><Route path="/checkout" element={<CheckoutPage />} /><Route path="/how-it-works" element={<HowItWorksPage />} /><Route path="*" element={<NotFoundPage />} /></Routes>
  </motion.div></AnimatePresence><Footer /></>;
}
export default function App() {
  return <MotionConfig reducedMotion="user"><BrowserRouter><BagProvider><AppRoutes /></BagProvider></BrowserRouter></MotionConfig>;
}
