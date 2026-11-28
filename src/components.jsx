import React, { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X, SunMedium } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cases, guides, productFamilies, solutions } from "./data/site";




export function SectionHeading({ eyebrow, title, copy, light = false }) {
  return <div className={`section-heading ${light ? "section-heading-light" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const links = [
    ["Products", "/products"],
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
          {links.map(([label, href]) => <NavLink key={href} className={({ isActive }) => isActive ? "active" : ""} to={href}>{label}</NavLink>)}
        </nav>
        <Link className="header-cta" to="/contact">Request information <ArrowUpRight size={16} /></Link>
        <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="mobile-menu" data-component="mobile-navigation">
        <div className="mobile-menu-top"><span>Explore CHUNYUN</span><button aria-label="Close navigation" onClick={() => setOpen(false)}><X /></button></div>
        {links.map(([label, href]) => <Link key={href} to={href} onClick={() => setOpen(false)} className={location.pathname === href ? "active" : ""}>{label}<ArrowUpRight size={17} /></Link>)}
        <Link className="mobile-menu-cta" to="/contact" onClick={() => setOpen(false)}>Request information <ArrowUpRight size={17} /></Link>
      </div>}
    </header>
  );
