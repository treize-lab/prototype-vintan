import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/images/logo.jpeg';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Players', href: '#players' },
  { label: 'Partnerships', href: '#partnerships' },
  { label: 'International Trials', href: '#trials' },
  { label: 'Programs', href: '#programs' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg shadow-black/50 border-b border-yellow-700/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative">
            <img src={logo} alt="Vintana Agency logo" className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-full border border-yellow-500/20 flex-shrink-0" />
          </div>
          <div>
            <div className="text-white font-serif text-xl font-bold tracking-widest leading-none group-hover:text-yellow-400 transition-colors">
              VINTANA
            </div>
            <div className="text-yellow-500/70 text-xs tracking-[0.25em] font-light mt-0.5">
              AGENCY
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden xl:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden xl:block gold-btn text-xs"
        >
          Contact Us
        </a>

        {/* Mobile burger */}
        <button
          className="xl:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`xl:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(8,8,8,0.98)' }}
      >
        <div className="px-6 py-4 flex flex-col gap-5 border-t border-yellow-700/20">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link text-base py-1"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="gold-btn text-center mt-2">
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  );
}
