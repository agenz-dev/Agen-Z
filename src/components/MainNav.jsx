import { useRef } from 'react';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our Work' },
  { href: '#team', label: 'The Team' },
  { href: '#contact', label: 'Contact' },
];

export default function MainNav({ navRef }) {
  return (
    <nav ref={navRef}>
      <a href="#" className="logo"><img src="/logo-navbar.webp" alt="AgenZ" /></a>
      <div className="nav-links">
        {NAV_LINKS.map(l => <a key={l.label} href={l.href}>{l.label}</a>)}
      </div>
    </nav>
  );
}

export { NAV_LINKS };
