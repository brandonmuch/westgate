import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams,
} from "react-router-dom";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import logo from "../Images/DCO-Logo-1.webp";
import { newArrivals, products } from "./catalog";
import type { Product } from "./catalog";

type BagLine = { slug: string; size: string; quantity: number };
type BagContextValue = {
  items: BagLine[];
  add: (slug: string, size: string) => void;
  change: (slug: string, size: string, quantity: number) => void;
  remove: (slug: string, size: string) => void;
};
const BagContext = createContext<BagContextValue | null>(null);

function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagLine[]>(() => {
    try {
      const saved = window.localStorage.getItem("dco-demo-bag");
      const parsed: unknown = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.filter((item): item is BagLine =>
        item && typeof item.slug === "string" && typeof item.size === "string"
        && Number.isInteger(item.quantity) && item.quantity > 0
      ) : [];
    } catch { return []; }
  });
  useEffect(() => { window.localStorage.setItem("dco-demo-bag", JSON.stringify(items)); }, [items]);

  const add = (slug: string, size: string) => setItems((current) => {
    const existing = current.find((item) => item.slug === slug && item.size === size);
    return existing
      ? current.map((item) => item.slug === slug && item.size === size ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { slug, size, quantity: 1 }];
  });
  const change = (slug: string, size: string, quantity: number) => setItems((current) =>
    quantity < 1
      ? current.filter((item) => !(item.slug === slug && item.size === size))
      : current.map((item) => item.slug === slug && item.size === size ? { ...item, quantity } : item)
  );
  const remove = (slug: string, size: string) => setItems((current) =>
    current.filter((item) => !(item.slug === slug && item.size === size))
  );
  return <BagContext.Provider value={{ items, add, change, remove }}>{children}</BagContext.Provider>;
}
function useBag() {
  const value = useContext(BagContext);
  if (!value) throw new Error("useBag must be used inside BagProvider");
  return value;
}
function formatPrice(price: number) {
  return "US$" + price.toFixed(2);
}

function Icon({ name }: { name: "search" | "bag" | "menu" | "close" | "arrow" | "plus" }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "search") return <svg {...common}><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 4.2 4.2" /></svg>;
  if (name === "bag") return <svg {...common}><path d="M5 8.5h14l1 12H4l1-12Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>;
  if (name === "menu") return <svg {...common}><path d="M3 7h18M3 12h18M3 17h18" /></svg>;
  if (name === "close") return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  if (name === "plus") return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
  return <svg {...common}><path d="M4 12h15M13 5l7 7-7 7" /></svg>;
}

const pageMotion: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
  exit: { opacity: 0, y: -7, transition: { duration: 0.16, ease: "easeOut" } },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

function Header() {
  const { items } = useBag();
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const location = useLocation();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const results = useMemo(() => products.filter((product) =>
    (product.name + " " + product.category + " " + product.kind).toLowerCase().includes(search.toLowerCase())
  ).slice(0, 5), [search]);
  useEffect(() => { setMenuOpen(false); setSearchOpen(false); setSearch(""); }, [location.pathname]);

  return (
    <>
      {announcementVisible && <div className="top-note"><span>Discover the latest edit at DCO.</span><button type="button" className="announcement-close" aria-label="Close announcement" onClick={() => setAnnouncementVisible(false)}><Icon name="close" /></button></div>}
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Designer Clothing Outlet home"><img src={logo} alt="Designer Clothing Outlet" /></Link>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/shop/women">Women</NavLink>
          <NavLink to="/shop/men">Men</NavLink>
          <NavLink to="/new-arrivals">New arrivals</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <div className="mobile-nav-extra"><Link to="/shop/accessories">Accessories</Link><Link to="/bag">Shopping bag ({count})</Link></div>
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="Search products" onClick={() => setSearchOpen(true)}><Icon name="search" /></button>
          <Link className="bag-link" to="/bag" aria-label={"Shopping bag, " + count + " items"}><Icon name="bag" /><span>{count}</span></Link>
          <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
        </div>
      </header>
      <AnimatePresence>
        {searchOpen && (
          <motion.div className="search-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
            <motion.section className="search-panel" initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} role="dialog" aria-modal="true" aria-label="Search products">
              <div className="search-heading"><span>Search the collection</span><button className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><Icon name="close" /></button></div>
              <input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search clothing and accessories" />
              <div className="search-results">
                {search && results.map((product) => <Link key={product.slug} to={"/product/" + product.slug}><span>{product.name}</span><span>{formatPrice(product.price)}</span></Link>)}
                {search && results.length === 0 && <p>No matching pieces. Try another search.</p>}
                {!search && <p>Try searching for tailoring, denim or knitwear.</p>}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className}
    initial={reduced ? false : { opacity: 0, y: 22 }}
    whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.58, ease: "easeOut" }}>{children}</motion.div>;
}

function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.article className="product-card" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.44, delay: Math.min(index % 4, 3) * 0.05, ease: "easeOut" }}>
      <Link className="product-image" to={"/product/" + product.slug} aria-label={"View " + product.name}>
        <img src={product.image} alt={product.name} loading={index < 4 ? "eager" : "lazy"} decoding="async" />
        {product.isNew && <span className="product-tag">New</span>}
        <span className="product-view" aria-hidden="true"><Icon name="plus" /></span>
      </Link>
      <div className="product-info">
        <div><p className="product-category">{product.category} / {product.kind}</p><h3><Link to={"/product/" + product.slug}>{product.name}</Link></h3></div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>
    </motion.article>
  );
}

const categoryTiles = [
  { name: "Women", path: "/shop/women", image: products[0].image, note: "Considered everyday pieces" },
  { name: "Men", path: "/shop/men", image: products[6].image, note: "Modern wardrobe staples" },
  { name: "New arrivals", path: "/new-arrivals", image: products[10].image, note: "The latest edit" },
  { name: "Accessories", path: "/shop/accessories", image: products[12].image, note: "The finishing touch" },
];

function HomePage() {
  return (
    <main id="main-content">
      <section className="hero">
        <div className="hero-copy">
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.64, ease: "easeOut" }}>Style<br />for less<span>.</span></motion.h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>Discover premium fashion at Designer Clothing Outlet.</motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.48 }}><Link to="/shop" className="button button-black">Shop the collection <Icon name="arrow" /></Link></motion.div>
        </div>
      </section>

      <section className="category-strip" aria-label="Shop by category">
        {categoryTiles.map((item) => (
          <Link to={item.path} className="category-tile" key={item.name}>
            <img src={item.image} alt="" loading="eager" fetchPriority="high" decoding="async" width="900" height="1100" /><span className="category-shade" />
            <span className="category-title">{item.name}<Icon name="arrow" /></span><span className="category-note">{item.note}</span>
          </Link>
        ))}
      </section>

      <Reveal className="section-heading-row">
        <div><h2>New arrivals<span>.</span></h2><p>Fresh styles. Timeless pieces.</p></div>
        <Link className="text-link" to="/new-arrivals">Explore new in <Icon name="arrow" /></Link>
      </Reveal>
      <section className="home-products">{newArrivals.slice(0, 4).map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</section>

      <section className="black-feature">
        <div className="red-ribbon" />
        <div className="black-feature-copy"><Reveal><h2>Premium fashion.<br /><em>Anywhere.</em></h2></Reveal><p>Shop online or visit us at Sam Levy's Village, Borrowdale.</p></div>
        <Link to="/shop" className="button button-red">Shop now <Icon name="arrow" /></Link>
      </section>

      <section className="home-editorial">
        <div className="editorial-image"><img src={products[1].image} alt="White shirt from the sample fashion collection" loading="lazy" /></div>
        <div className="editorial-copy"><h2>A closer look.<br /><em>From anywhere.</em></h2><p>Explore a curated catalogue, view product details and discover new pieces without needing to be in the store.</p><Link to="/shop" className="text-link">Browse the collection <Icon name="arrow" /></Link></div>
      </section>
    </main>
  );
}

function CollectionPage({ mode = "all" }: { mode?: "all" | "new" }) {
  const { category } = useParams();
  const active = mode === "new" ? "New arrivals" : category ? category.charAt(0).toUpperCase() + category.slice(1) : "All pieces";
  const shown = useMemo(() => {
    if (mode === "new") return newArrivals;
    if (!category || category === "all") return products;
    return products.filter((product) => product.category.toLowerCase() === category.toLowerCase());
  }, [mode, category]);
  return (
    <main id="main-content" className="collection-page">
      <div className="collection-intro"><div><h1>{mode === "new" ? <>Just landed<span>.</span></> : active === "All pieces" ? <>The collection<span>.</span></> : <>{active}<span>.</span></>}</h1><p>Explore clothing and accessories selected for everyday style.</p></div><span className="collection-count">{String(shown.length).padStart(2, "0")} pieces</span></div>
      <div className="collection-toolbar">
        <div className="collection-filters" aria-label="Collection filters">
          <Link className={active === "All pieces" ? "filter-active" : ""} to="/shop">All</Link>
          <Link className={active === "Women" ? "filter-active" : ""} to="/shop/women">Women</Link>
          <Link className={active === "Men" ? "filter-active" : ""} to="/shop/men">Men</Link>
          <Link className={active === "Accessories" ? "filter-active" : ""} to="/shop/accessories">Accessories</Link>
          <Link className={mode === "new" ? "filter-active" : ""} to="/new-arrivals">New arrivals</Link>
        </div>
        <span>Illustrative demo catalogue</span>
      </div>
      <section className="collection-grid">{shown.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</section>
      <p className="demo-note">Demo catalogue: product names, images, sizes and prices are illustrative and shown for presentation only. Final stock, pricing and fulfilment will be confirmed by the store.</p>
    </main>
  );
}

function ProductPage() {
  const { slug = "" } = useParams();
  const product = products.find((item) => item.slug === slug);
  const { add } = useBag();
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();
  if (!product) return <NotFoundPage />;
  const selectedProduct = product;
  const sizes = selectedProduct.sizes ?? ["One size"];
  function addToBag() {
    if (!size) return;
    add(selectedProduct.slug, size);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }
  return (
    <main id="main-content" className="product-page">
      <div className="product-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{selectedProduct.name}</span></div>
      <div className="product-detail">
        <div className="product-detail-image"><img src={selectedProduct.image} alt={selectedProduct.name} /></div>
        <div className="product-detail-copy">
          <p className="product-category">{selectedProduct.category} / {selectedProduct.kind}</p><h1>{selectedProduct.name}</h1><p className="detail-price">{formatPrice(selectedProduct.price)}</p>
          <p className="detail-description">{selectedProduct.description}</p>
          <div className="size-select"><div><span>Select a size</span><button type="button" onClick={() => setSize("")}>Clear</button></div><div className="size-options">{sizes.map((option) => <button key={option} className={size === option ? "selected" : ""} type="button" onClick={() => setSize(option)}>{option}</button>)}</div></div>
          <button className="button button-red add-to-bag" type="button" onClick={addToBag} disabled={!size}>{added ? "Added to bag" : "Add to bag"} <Icon name="arrow" /></button>
          {!size && <p className="field-hint">Choose a size to continue.</p>}
          {added && <p className="success-message" role="status">Added to your demo bag. <button type="button" onClick={() => navigate("/bag")}>View bag</button></p>}
          <div className="detail-information"><p>Product details</p><p>Images and product information are illustrative placeholders for this website presentation.</p><p>Stock, sizes, final pricing and delivery options are confirmed by the store before orders open.</p></div>
        </div>
      </div>
    </main>
  );
}

function BagPage() {
  const { items, change, remove } = useBag();
  const lines = items.map((item) => ({ ...item, product: products.find((product) => product.slug === item.slug) })).filter((item): item is BagLine & { product: Product } => Boolean(item.product));
  const subtotal = lines.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  return (
    <main id="main-content" className="bag-page">
      <div className="collection-intro"><div><h1>Your bag<span>.</span></h1><p>Review the pieces you've selected.</p></div><span className="collection-count">{lines.length} items</span></div>
      {lines.length === 0 ? <div className="empty-bag"><h2>Your bag is waiting.</h2><p>Explore the collection and add a few favourites.</p><Link className="button button-black" to="/shop">Continue shopping <Icon name="arrow" /></Link></div> : (
        <div className="bag-layout">
          <div className="bag-lines">{lines.map((item) => (
            <article className="bag-line" key={item.slug + item.size}>
              <Link to={"/product/" + item.slug} className="bag-line-image"><img src={item.product.image} alt={item.product.name} /></Link>
              <div className="bag-line-copy"><p className="product-category">{item.product.category} / {item.product.kind}</p><h2><Link to={"/product/" + item.slug}>{item.product.name}</Link></h2><p>Size: {item.size}</p><span>{formatPrice(item.product.price)}</span><button className="remove-line" onClick={() => remove(item.slug, item.size)}>Remove</button></div>
              <div className="quantity-control"><button onClick={() => change(item.slug, item.size, item.quantity - 1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => change(item.slug, item.size, item.quantity + 1)} aria-label="Increase quantity">+</button></div>
            </article>
          ))}</div>
          <aside className="bag-summary"><h2>Summary</h2><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Delivery and payment methods would be confirmed with the store before launch.</p><Link className="button button-red" to="/checkout">Continue to checkout <Icon name="arrow" /></Link><Link className="continue-link" to="/shop">Continue shopping</Link></aside>
        </div>
      )}
      <p className="demo-note">This is a demonstration shopping bag. No order or payment is being submitted.</p>
    </main>
  );
}

function CheckoutPage() {
  return <main id="main-content" className="simple-page"><div className="simple-page-inner"><h1>Checkout preview<span>.</span></h1><p>This demonstration shows the next step after adding products to your bag. Live checkout, payment methods, delivery regions and order confirmation will be connected once the store approves its fulfilment process.</p><Link to="/bag" className="button button-black">Return to your bag <Icon name="arrow" /></Link></div></main>;
}

function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <section className="about-hero"><div><h1>Style finds<br /><em>its way.</em></h1><p>Designer Clothing Outlet brings a curated fashion edit to Sam Levy's Village in Borrowdale.</p></div><img src={products[0].image} alt="Tailored black blazer from the sample fashion edit" /></section>
      <section className="about-copy"><h2>A store in Borrowdale.<br /><em>A catalogue without borders.</em></h2><div><p>Discover pieces from the DCO edit, explore product details and keep up with new arrivals. The online storefront is designed to make the collection easier to browse, wherever customers are.</p><p>Visit the store at Sam Levy's Village, Suite W, Borrowdale, Harare, or connect with the team through its social channels.</p><a className="text-link" href="https://www.samlevysvillage.com/" target="_blank" rel="noreferrer">Explore Sam Levy's Village <Icon name="arrow" /></a></div></section>
      <section className="about-cta"><h2>Find your next piece<span>.</span></h2><Link to="/shop" className="button button-red">Shop the collection <Icon name="arrow" /></Link></section>
    </main>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  function submit(event: FormEvent) { event.preventDefault(); setSent(true); }
  return (
    <main id="main-content" className="contact-page">
      <div className="collection-intro"><div><h1>Get in touch<span>.</span></h1><p>Questions about the collection? Reach out to Designer Clothing Outlet.</p></div></div>
      <div className="contact-layout">
        <section className="store-details"><h2>Visit the store.</h2><p>Suite W<br />Sam Levy's Village<br />Borrowdale, Harare, Zimbabwe</p><a href="https://www.samlevysvillage.com/" target="_blank" rel="noreferrer" className="text-link">Visit Sam Levy's Village website <Icon name="arrow" /></a><div className="social-links"><a href="https://www.instagram.com/dcozimbabwe/?hl=en" target="_blank" rel="noreferrer">Instagram <Icon name="arrow" /></a><a href="https://www.facebook.com/designer.clothingoutlet/" target="_blank" rel="noreferrer">Facebook <Icon name="arrow" /></a></div></section>
        <form className="contact-form" onSubmit={submit}><h2>Send an enquiry.</h2><label>Your name<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" /></label><label>Email address<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" /></label><label>Message<textarea required rows={4} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="How can we help?" /></label><button className="button button-black" type="submit">Send enquiry <Icon name="arrow" /></button>{sent && <p className="form-confirmation" role="status">This demo form is not connected yet. Please use Instagram or Facebook to contact the store.</p>}<p className="form-footnote">Enquiry form shown for demonstration. A secure contact route will be connected before launch.</p></form>
      </div>
    </main>
  );
}

function NotFoundPage() {
  return <main className="simple-page"><div className="simple-page-inner"><h1>Page not found<span>.</span></h1><p>Let's get you back to the collection.</p><Link to="/shop" className="button button-black">Browse the collection <Icon name="arrow" /></Link></div></main>;
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Link to="/"><img src={logo} alt="Designer Clothing Outlet" /></Link></div>
        <div className="footer-links"><p>Explore</p><Link to="/shop">Shop all</Link><Link to="/shop/women">Women</Link><Link to="/shop/men">Men</Link><Link to="/new-arrivals">New arrivals</Link><Link to="/shop/accessories">Accessories</Link></div>
        <div className="footer-links"><p>Information</p><Link to="/about">About DCO</Link><Link to="/contact">Contact</Link><a href="https://www.instagram.com/dcozimbabwe/?hl=en" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/designer.clothingoutlet/" target="_blank" rel="noreferrer">Facebook</a></div>

      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Designer Clothing Outlet</span></div>
    </footer>
  );
}

function RoutedPages() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial="initial" animate="animate" exit="exit" variants={pageMotion}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<CollectionPage />} />
          <Route path="/shop/:category" element={<CollectionPage />} />
          <Route path="/new-arrivals" element={<CollectionPage mode="new" />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/bag" element={<BagPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter><BagProvider><ScrollToTop /><Header /><RoutedPages /><Footer /></BagProvider></BrowserRouter>
    </MotionConfig>
  );
}
