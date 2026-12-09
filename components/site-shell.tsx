"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X, Instagram, Linkedin, Youtube } from "lucide-react";

const services = [
  ["SEO & Organic Growth","/seo"],["Social Media Marketing","/social-media-marketing"],
  ["UI/UX Design","/ui-ux-design"],["Website Design & Development","/website-design"],
  ["Branding & Creative Design","/branding"]
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open,setOpen] = useState(false);
  const [serviceOpen,setServiceOpen] = useState(false);
  return <>
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="wordmark" onClick={()=>setOpen(false)}>Inovativex<span>HQ.</span></Link>
        <nav className={open ? "main-nav nav-open" : "main-nav"}>
          <div className="nav-services">
            <button className="nav-link" onClick={()=>setServiceOpen(!serviceOpen)}>Services <ChevronDown size={14}/></button>
            {serviceOpen && <div className="mega-menu">{services.map(([name,url])=><Link key={url} href={url} onClick={()=>{setOpen(false);setServiceOpen(false)}}>{name}<ArrowUpRight size={14}/></Link>)}</div>}
          </div>
          <Link href="/work" onClick={()=>setOpen(false)}>Work</Link>
          <Link href="/about" onClick={()=>setOpen(false)}>About</Link>
          <Link href="/insights" onClick={()=>setOpen(false)}>Insights</Link>
          <Link href="/contact" onClick={()=>setOpen(false)}>Contact</Link>
        </nav>
        <Link href="/contact" className="nav-cta">Let’s Talk <ArrowUpRight size={15}/></Link>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </header>
    <main>{children}</main>
    <footer className="footer">
      <div className="footer-grid">
        <div><Link href="/" className="wordmark footer-logo">Inovativex<span>HQ.</span></Link><p>A digital growth and creative studio helping ambitious businesses build stronger brands and better digital experiences.</p><div className="socials"><a aria-label="LinkedIn" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/></a><a aria-label="Instagram" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram/></a><a aria-label="YouTube" href="https://www.youtube.com/" target="_blank" rel="noreferrer"><Youtube/></a></div></div>
        <div><h4>Services</h4>{services.map(([n,u])=><Link key={u} href={u}>{n}</Link>)}</div>
        <div><h4>Explore</h4><Link href="/work">Our Work</Link><Link href="/about">About Us</Link><Link href="/insights">Insights</Link><Link href="/pricing">Engagement Models</Link><Link href="/faq">FAQs</Link></div>
        <div><h4>Start a conversation</h4><p>Tell us what you’re building. We’ll help you find the right next step.</p><Link className="footer-contact" href="/contact">Discuss your project <ArrowUpRight size={15}/></Link><a href="mailto:hello@inovativex.com">hello@inovativex.com</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Inovativex HQ. All rights reserved.</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
    </footer>
  </>;
}