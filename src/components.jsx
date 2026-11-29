import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail, Menu, X, SunMedium } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cases, guides, productFamilies, solutions, supportPolicies } from "./data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [productsDismissed, setProductsDismissed] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [supportDismissed, setSupportDismissed] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);
  const supportDropdownRef = useRef(null);
  useEffect(() => {
    setProductsOpen(false);
    setProductsDismissed(false);
    setSupportOpen(false);
    setSupportDismissed(false);
  }, [location.pathname]);
  useEffect(() => {
    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setProductsOpen(false);
      if (supportDropdownRef.current && !supportDropdownRef.current.contains(event.target)) setSupportOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);
  const productsActive = location.pathname.startsWith("/products");
  const supportActive = location.pathname.startsWith("/support");
  const links = [
    ["Solutions", "/solutions"],
    ["Guides", "/guides"],
    ["Cases", "/cases"],
    ["About", "/about"],
  ];
  return (
    <header className="site-header" data-component="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="CHUNYUN home">
          <span className="brand-mark"><SunMedium size={18} strokeWidth={2.2} /></span>
          <span><strong>CHUNYUN</strong><small>NEW ENERGY</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
<div ref={dropdownRef} className={`nav-dropdown ${productsActive ? "active" : ""} ${productsOpen ? "is-open" : ""}`} onMouseEnter={() => { if (!productsDismissed) setProductsOpen(true); }} onMouseLeave={() => { setProductsDismissed(false); setProductsOpen(false); }}>
            <NavLink className="nav-dropdown-trigger" to="/products" aria-haspopup="true" aria-expanded={productsOpen} onFocus={() => setProductsOpen(true)} onClick={() => setProductsOpen((value) => !value)}>Products <ChevronDown size={13} /></NavLink>
            <div className="nav-dropdown-menu" aria-label="Product categories">
              {productFamilies.map((item) => <Link key={item.slug} to={`/products/${item.slug}`} onFocus={() => setProductsOpen(true)} onClick={(event) => { setProductsDismissed(true); setProductsOpen(false); event.currentTarget.blur(); }}>{item.title}</Link>)}
            </div>
          </div>
          {links.map(([label, href]) => <NavLink key={href} className={({ isActive }) => isActive ? "active" : ""} to={href}>{label}</NavLink>)}
          <div ref={supportDropdownRef} className={`nav-dropdown support-dropdown ${supportActive ? "active" : ""} ${supportOpen ? "is-open" : ""}`} onMouseEnter={() => { if (!supportDismissed) setSupportOpen(true); }} onMouseLeave={() => { setSupportDismissed(false); setSupportOpen(false); }}>
            <NavLink className="nav-dropdown-trigger" to="/support" aria-haspopup="true" aria-expanded={supportOpen} onFocus={() => setSupportOpen(true)} onClick={(event) => { event.preventDefault(); setSupportDismissed(false); setSupportOpen((value) => !value); }}>Support <ChevronDown size={13} /></NavLink>
            <div className="nav-dropdown-menu" aria-label="Support pages">{supportPolicies.map((policy) => <Link key={policy.slug} to={`/support/${policy.slug}`} onFocus={() => setSupportOpen(true)} onClick={(event) => { setSupportDismissed(true); setSupportOpen(false); event.currentTarget.blur(); }}>{policy.title}</Link>)}<Link to="/support/solar-system-configuration" onFocus={() => setSupportOpen(true)} onClick={(event) => { setSupportDismissed(true); setSupportOpen(false); event.currentTarget.blur(); }}>Solar system configuration</Link></div>
          </div>
        </nav>
        <Link className="header-cta" to="/contact">Request information <ArrowUpRight size={16} /></Link>
        <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="mobile-menu" data-component="mobile-navigation">
        <div className="mobile-menu-top"><span>Explore CHUNYUN</span><button aria-label="Close navigation" onClick={() => setOpen(false)}><X /></button></div>
        <div className={`mobile-product-group ${productsActive ? "active" : ""}`}>
          <Link to="/products" onClick={() => setOpen(false)} className={location.pathname === "/products" ? "active" : ""}>Products<ArrowUpRight size={17} /></Link>
          <div className="mobile-product-links" aria-label="Product categories">
            {productFamilies.map((item) => <Link key={item.slug} to={`/products/${item.slug}`} onClick={() => setOpen(false)} className={location.pathname === `/products/${item.slug}` ? "active" : ""}>{item.title}<ArrowUpRight size={15} /></Link>)}
          </div>
        </div>
        {links.map(([label, href]) => <Link key={href} to={href} onClick={() => setOpen(false)} className={location.pathname === href ? "active" : ""}>{label}<ArrowUpRight size={17} /></Link>)}
        <div className="mobile-product-group mobile-support-group">
          <Link to="/support" onClick={() => setOpen(false)} className={location.pathname === "/support" ? "active" : ""}>Support<ArrowUpRight size={17} /></Link>
          <div className="mobile-product-links" aria-label="Support pages">{supportPolicies.map((policy) => <Link key={policy.slug} to={`/support/${policy.slug}`} onClick={() => setOpen(false)} className={location.pathname === `/support/${policy.slug}` ? "active" : ""}>{policy.title}<ArrowUpRight size={15} /></Link>)}<Link to="/support/solar-system-configuration" onClick={() => setOpen(false)} className={location.pathname === "/support/solar-system-configuration" ? "active" : ""}>Solar system configuration<ArrowUpRight size={15} /></Link></div>
        </div>
        <Link className="mobile-menu-cta" to="/contact" onClick={() => setOpen(false)}>Request information <ArrowUpRight size={17} /></Link>
      </div>}
    </header>
  );
}

export function Footer() {
  return <footer className="site-footer" data-component="site-footer"><div className="container footer-grid">
    <div><Link className="brand footer-brand" to="/"><span className="brand-mark"><SunMedium size={18} /></span><span><strong>CHUNYUN</strong><small>NEW ENERGY</small></span></Link><p>CHUNYUN NEW ENERGY (HK) LIMITED<br />Solar products and system conversations.</p></div>
    <div><span className="footer-label">Explore</span><Link to="/products">Products</Link><Link to="/solutions">Solutions</Link><Link to="/guides">Technical guides</Link></div>
    <div><span className="footer-label">Start a conversation</span><p>Contact details will be added from the approved company profile.</p><Link className="text-link" to="/contact">Open inquiry page <ArrowUpRight size={15} /></Link></div>
  </div><div className="container footer-bottom"><span>© CHUNYUN NEW ENERGY (HK) LIMITED</span><span>Built for clear product decisions.</span></div></footer>;
}

export function SectionHeading({ eyebrow, title, copy, light = false }) {
  return <div className={`section-heading ${light ? "section-heading-light" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

export function PageIntro({ eyebrow, title, copy }) {
  return <section className="page-intro"><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p></div></section>;
}

export function ProductCard({ item }) {
  const categoryPath = `/products/${item.slug}`;
  return <article className="product-card" data-component="product-card"><Link className="product-image product-category-media" to={categoryPath}><img src={item.image} alt={`${item.title} product category`} loading="lazy" /></Link><div className="product-card-body"><span className="card-kicker">{item.kicker}</span><h3><Link className="product-category-title" to={categoryPath}>{item.title}</Link></h3><p>{item.copy}</p>{item.series && <div className="series-list"><span>Public reference series</span><ul>{item.series.slice(0, 4).map((series) => <li key={series}>{series}</li>)}</ul>{item.series.length > 4 && <small>+ {item.series.length - 4} more series to confirm</small>}</div>}<Link className="text-link" to={categoryPath}>Open category <ArrowUpRight size={15} /></Link></div></article>;
}

export function InquiryBand() {
  return <section className="inquiry-band" data-component="inquiry-band"><div className="container inquiry-inner"><div><span className="eyebrow eyebrow-amber">Project conversation</span><h2>Bring us the system question.</h2><p>Share the application, the product scope and the information you already have. We will use the approved brief to shape the next step.</p></div><Link className="button button-accent" to="/contact">Start an inquiry <ArrowUpRight size={17} /></Link></div></section>;
}

export function ContactFloat() {
  return <aside className="contact-float" aria-label="Contact CHUNYUN"><a className="contact-float-button contact-float-whatsapp" href="https://wa.me/8613560222709" target="_blank" rel="noreferrer" aria-label="Contact CHUNYUN on WhatsApp" title="WhatsApp"><svg className="whatsapp-logo" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.5a12.5 12.5 0 0 0-10.8 18.8L3.5 28.5l6.4-1.7A12.5 12.5 0 1 0 16 3.5Z" fill="none" stroke="currentColor" strokeWidth="2.2"/><path d="M11.7 10.2c.3-.3.7-.4 1.1-.2l1.6 1c.4.2.5.7.3 1.1l-.7 1.1c.8 1.6 2 2.8 3.6 3.6l1.1-.7c.4-.2.9-.1 1.1.3l1 1.6c.2.4.1.8-.2 1.1-.6.6-1.5.9-2.3.7-4.1-1.1-7.3-4.3-8.4-8.4-.2-.8.1-1.7.7-2.2Z" fill="currentColor"/></svg></a><a className="contact-float-button contact-float-email" href="mailto:kuanzedezhong@126.com" aria-label="Email CHUNYUN" title="Email"><Mail size={23} /></a></aside>;
}

export function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return <div className="accordion"><button aria-expanded={open} onClick={() => setOpen(!open)}><span>{title}</span>{open ? <ChevronDown className="rotate" size={19} /> : <ChevronDown size={19} />}</button>{open && <div className="accordion-content">{children}</div>}</div>;
}

export { cases, guides, productFamilies, solutions };
