'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, isActive } from "./nav-links";

export default function Navigation() {
  const pathname = usePathname();
  return (
    <nav style={{ display: 'flex', gap: '36px', alignItems: 'center', whiteSpace: 'nowrap', flexShrink: 0 }}>
      {navLinks.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className="tc-nav-link"
            aria-current={active ? 'page' : undefined}
            style={{
              color: active ? '#2C7A7B' : '#1A202C',
              fontWeight: active ? 600 : 500,
              fontSize: '0.95rem',
              textDecoration: 'none',
              position: 'relative',
            }}
          >
            {link.label}
          </Link>
        );
      })}
      <style>{`
        .tc-nav-link:hover { color: #2C7A7B !important; }
        .tc-nav-link[aria-current="page"]::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: -6px;
          height: 2px; border-radius: 2px; background: #2C7A7B;
        }
      `}</style>
    </nav>
  );
}
