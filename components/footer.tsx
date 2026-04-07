import Link from "next/link";

import { Logo } from "@/components/logo";
import { detailNav } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo showTagline={false} className="footer-brand" />
          <p className="footer-kicker">Product Showcase</p>
          <h3>AI commerce product storytelling that is strong enough to share with real buyers.</h3>
          <p>
            Use this site as a polished portfolio link, product demo, or client-facing landing page for AI commerce
            solutions across Shopify, WooCommerce, Magento, marketplaces, and custom stacks.
          </p>
        </div>

        <div>
          <p className="footer-kicker">Pages</p>
          <ul className="footer-list">
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/features">Features</Link>
            </li>
            <li>
              <Link href="/pricing">Pricing</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-kicker">
            <Link href="/solutions">Solutions</Link>
          </p>
          <ul className="footer-list">
            {detailNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-kicker">Legal</p>
          <ul className="footer-list">
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>Copyright 2026 CartPilot AI. Built for modern commerce proposals and demos.</p>
      </div>
    </footer>
  );
}
